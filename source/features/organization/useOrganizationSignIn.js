import { useState, useCallback, useRef, useEffect } from "react";
import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.js";
import { CONNECTION_TRUST_DESTINATION_KEY } from "../authentication/authenticationConstants.js";
import { clearAllStorageEntries } from "../../services/storage/legacyStorage.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { organizationLoginFailedMessage } from "./organizationLoginFailedMessage.js";
import { useQueuedSend } from "../account/useQueuedSend.js";
import { isPasskeySupported } from "../authentication/MfaVerificationForm.jsx";
import { postPasskeyLogin } from "../authentication/postPasskeyLogin.js";
import { getLoginErrorMessage } from "../authentication/getLoginErrorMessage.js";
import {
  startRegistration,
  startAuthentication,
  WebAuthnAbortService,
} from "@simplewebauthn/browser";
import { requestLoginOptions } from "../authentication/requestLoginOptions.js";
import { isUserCancelledError } from "../../shared/utils/isUserCancelledError.js";

function usePasskeySignIn({ enabled, onSignedIn, onAttemptStart }) {
  const [passkeysSupported, setPasskeysSupported] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [loginErrorMessage, setLoginErrorMessage] = useState("");
  const [attempt, setAttempt] = useState(0);
  const attemptRef = useRef(0);
  const isSigningInRef = useRef(false);
  const refreshTimerRef = useRef(null);
  const onSignedInRef = useRef(onSignedIn);
  onSignedInRef.current = onSignedIn;
  const onAttemptStartRef = useRef(onAttemptStart);
  onAttemptStartRef.current = onAttemptStart;
  const updateCount = useCallback(() => setAttempt((previousCount) => previousCount + 1), []);
  useEffect(() => {
    setPasskeysSupported(isPasskeySupported());
  }, []);
  const isCaptchaRequired = !!enabled && passkeysSupported;
  const finishPasskeySignIn = useCallback(
    async (startAuthenticationResult) => {
      setSigningIn(true);
      setLoginErrorMessage("");
      onAttemptStartRef.current?.();
      const { ok, json } = await postPasskeyLogin({
        path: "/verify",
        body: {
          credential: startAuthenticationResult,
        },
      });
      if (ok) {
        onSignedInRef.current?.();
        return true;
      }
      setSigningIn(false);
      setLoginErrorMessage(getLoginErrorMessage(json));
      updateCount();
      return false;
    },
    [updateCount],
  );
  useEffect(() => {
    if (!isCaptchaRequired) return;
    let isCancelled = false;
    const current = attemptRef.current;
    const isSigningIn = () =>
      isCancelled || isSigningInRef.current || attemptRef.current !== current;
    const handleVisibilitychange = () => {
      if (!isSigningIn()) {
        if (!document.hidden) {
          updateCount();
          return;
        }
        document.addEventListener("visibilitychange", handleVisibilitychange, {
          once: true,
        });
      }
    };
    (async () => {
      let passkeyResponse;
      if (!(await startRegistration()) || isSigningIn()) return;
      const { ok, json } = await requestLoginOptions();
      if (!ok || isSigningIn()) return;
      const refreshDelaySeconds = Math.max((json.expiresInSeconds || 0) - 30, 30);
      clearTimeout(refreshTimerRef.current);
      const timeoutID = setTimeout(handleVisibilitychange, 1e3 * refreshDelaySeconds);
      refreshTimerRef.current = timeoutID;
      try {
        passkeyResponse = await startAuthentication({
          optionsJSON: json.options,
          useBrowserAutofill: true,
        });
      } catch (error) {
        if (!isUserCancelledError(error)) {
          console.error(error);
        }
        return;
      }
      clearTimeout(timeoutID);
      if (!isSigningIn()) {
        await finishPasskeySignIn(passkeyResponse);
      }
    })();
    return () => {
      isCancelled = true;
      clearTimeout(refreshTimerRef.current);
      document.removeEventListener("visibilitychange", handleVisibilitychange);
      WebAuthnAbortService.cancelCeremony();
    };
  }, [isCaptchaRequired, attempt, updateCount, finishPasskeySignIn]);
  return {
    available: isCaptchaRequired,
    signingIn,
    error: loginErrorMessage,
    signInWithPasskey: async () => {
      attemptRef.current += 1;
      isSigningInRef.current = true;
      clearTimeout(refreshTimerRef.current);
      setSigningIn(true);
      setLoginErrorMessage("");
      onAttemptStartRef.current?.();
      WebAuthnAbortService.cancelCeremony();
      let hasSignedIn = false;
      try {
        let passkeyResponse;
        const { ok, json } = await requestLoginOptions();
        if (!ok) {
          setSigningIn(false);
          setLoginErrorMessage(getLoginErrorMessage(json));
          return;
        }
        try {
          passkeyResponse = await startAuthentication({
            optionsJSON: json.options,
          });
        } catch (error) {
          setSigningIn(false);
          if (!isUserCancelledError(error)) {
            console.error(error);
            setLoginErrorMessage(getLoginErrorMessage(null));
          }
          return;
        }
        hasSignedIn = await finishPasskeySignIn(passkeyResponse);
      } finally {
        isSigningInRef.current = false;
        if (!hasSignedIn) {
          updateCount();
        }
      }
    },
    clearError: () => setLoginErrorMessage(""),
  };
}

function readSafeReturnURL() {
  const storedValue = window.localStorage.getItem("returnURL");
  if (!storedValue) return null;
  try {
    return new URL(storedValue, window.location.origin).origin === window.location.origin
      ? storedValue
      : null;
  } catch {
    return null;
  }
}

/** The sign-in requests of an organization with the captcha and what the user has to do next. */
export function useOrganizationSignIn({
  defaultEmail,
  hostConfig,
  user,
  chatRuntimeContext,
  onLoggedIn,
  allowChangeEmail,
  i18n,
}) {
  const [loginFailure, setLoginFailure] = useState(null);
  const [email, setEmail] = useState(defaultEmail);
  const isCaptchaRequired = !!hostConfig.emailLoginCaptchaRequired;
  const [cfToken, setCfToken] = useState("");
  const [turnstileSkipped, setTurnstileSkipped] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [hasCaptchaError, setHasCaptchaError] = useState(false);
  const updateTurnstileSkipped = useCallback(() => setTurnstileSkipped(true), []);
  const handleCaptchaToken = useCallback((token) => {
    setCfToken(token);
    if (token) {
      setHasCaptchaError(false);
    }
  }, []);
  const isCaptchaSolved = !isCaptchaRequired || turnstileSkipped || !!cfToken;
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [loginCode, setLoginCode] = useState("");
  const [isVerifyingCode, setIsVerifyingCode] = useState(false);
  const [useAltLogin, setUseAltLogin] = useState(false);
  const [isSsoSelected, setIsSsoSelected] = useState(false);
  const [emailLoginRequested, setEmailLoginRequested] = useState(false);
  const [unverifiedOrg, setUnverifiedOrg] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mfaLogin, setMfaLogin] = useState(null);
  const [pendingTrust, setPendingTrust] = useState(null);
  const loginCodeInputRef = useRef(null);
  const emailInputRef = useRef(null);
  useEffect(() => {
    setEmail(defaultEmail);
    setTimeout(() => {
      emailInputRef.current?.focus();
    }, []);
  }, [defaultEmail]);
  useEffect(() => {
    if (new URL(window.location.href).searchParams.get("trylogin")) {
      setUseAltLogin(true);
    }
  }, []);
  const handleRefreshMethods = async () => {
    const { ok, json } = await requestMfaEndpoint({
      path: "/login",
      method: "GET",
    });
    if (!(!!ok && !!json.pending)) return false;
    setMfaLogin(json);
    return true;
  };
  useEffect(() => {
    if (new URL(window.location.href).searchParams.get("mfa")) {
      handleRefreshMethods();
    } else {
      window.sessionStorage.removeItem(CONNECTION_TRUST_DESTINATION_KEY);
    }
  }, []);
  useEffect(() => {
    if (new URL(window.location.href).searchParams.get("connectionTrust")) {
      (async () => {
        try {
          const response = await fetch("/api/hosted-users/connection-trust");
          const json = await response.json();
          if (response.ok && json.pending) {
            setPendingTrust(json);
            return;
          }
        } catch (error) {
          console.error(error);
        }
        readConnectionTrust();
      })();
    }
  }, []);
  const readConnectionTrust = () => {
    const parsedURL = new URL(window.location.href);
    if (parsedURL.searchParams.has("connectionTrust")) {
      parsedURL.searchParams.delete("connectionTrust");
      window.history.replaceState(null, "", parsedURL.toString());
    }
  };
  const handleVerified = async ({ redirectPath, mfaRequired }) => {
    readConnectionTrust();
    const destination = redirectPath || readSafeReturnURL();
    if (mfaRequired) {
      if (destination) {
        window.sessionStorage.setItem(CONNECTION_TRUST_DESTINATION_KEY, destination);
      }
      handleReplaceState();
      setPendingTrust(null);
      await handleRefreshMethods();
      return;
    }
    if (destination) {
      window.location.href = destination;
      return;
    }
    onSignedIn();
  };
  const handleReplaceState = () => {
    const parsedURL = new URL(window.location.href);
    parsedURL.searchParams.set("mfa", "1");
    window.history.replaceState(null, "", parsedURL.toString());
  };
  const readMfaFromURL = () => {
    const parsedURL = new URL(window.location.href);
    if (parsedURL.searchParams.has("mfa")) {
      parsedURL.searchParams.delete("mfa");
      window.history.replaceState(null, "", parsedURL.toString());
    }
  };
  const onSignedIn = async () => {
    if (
      user?.externalUserID === "anonymous" &&
      chatRuntimeContext?.serverHostConfig?.publicModeAllowLogin
    ) {
      window.localStorage.clear();
      await clearAllStorageEntries();
    }
    setTimeout(() => {
      onLoggedIn?.();
    }, 2e3);
  };
  const passkeySignIn = usePasskeySignIn({
    enabled:
      hostConfig.allowPasskeyLogin &&
      hostConfig.allowLoginWithEmail &&
      !!allowChangeEmail &&
      !isSsoSelected &&
      !isCodeSent &&
      !mfaLogin,
    onSignedIn,
    onAttemptStart: () => setLoginFailure(""),
  });
  const requestLoginCode = async () => {
    if (isCaptchaSolved && email) {
      if (isCaptchaRequired) {
        setCfToken("");
        setHasCaptchaError(false);
        setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
      }
      try {
        setIsVerifyingCode(true);
        setLoginFailure("");
        passkeySignIn.clearError();
        setUnverifiedOrg(null);
        const storedValue = window.localStorage.getItem("SKIP_EMAIL");
        const response = await fetch("/api/hosted-users/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            orgID: hostConfig.orgID,
            skipEmail: storedValue,
            useAltLogin,
            ...(isCaptchaRequired
              ? {
                  cfToken,
                }
              : {}),
          }),
        });
        if (response.status >= 400) {
          const responseData = await response.json();
          if (responseData.error === "org_unverified") {
            setUnverifiedOrg({
              maskedAdminEmail: responseData.maskedAdminEmail,
              verificationEmailSent: false,
            });
            setIsVerifyingCode(false);
            return;
          }
          setLoginFailure(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(organizationLoginFailedMessage),
          );
          setIsVerifyingCode(false);
          return;
        }
        if (!response.ok) {
          setLoginFailure(i18n._(organizationLoginFailedMessage));
          setIsVerifyingCode(false);
          return;
        }
        setIsCodeSent(true);
        setTimeout(() => {
          loginCodeInputRef.current?.focus();
        }, 100);
      } catch (error) {
        console.error(error);
        setLoginFailure(organizationLoginFailedMessage);
      }
      setIsVerifyingCode(false);
    }
  };
  const resendVerificationEmail = async () => {
    try {
      setIsSubmitting(true);
      setLoginFailure("");
      const response = await fetch("/api/hosted-users/resend-org-verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          orgID: hostConfig.orgID,
        }),
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setLoginFailure(responseData.userMessage || organizationLoginFailedMessage);
        return;
      }
      if (!response.ok) {
        setLoginFailure(organizationLoginFailedMessage);
        return;
      }
      setUnverifiedOrg((previousState) =>
        previousState
          ? {
              ...previousState,
              verificationEmailSent: true,
            }
          : previousState,
      );
    } catch (error) {
      console.error(error);
      setLoginFailure(organizationLoginFailedMessage);
    } finally {
      setIsSubmitting(false);
    }
  };
  const verifyLoginCode = async () => {
    try {
      setIsVerifyingCode(true);
      setLoginFailure("");
      const response = await fetch("/api/hosted-users/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          code: loginCode,
          orgID: hostConfig.orgID,
        }),
        credentials: "include",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setLoginFailure(responseData.userMessage || organizationLoginFailedMessage);
        setIsVerifyingCode(false);
        return;
      }
      if (!response.ok) {
        setLoginFailure(organizationLoginFailedMessage);
        setIsVerifyingCode(false);
        return;
      }
      if ((await response.json().catch(() => ({}))).mfaRequired) {
        if (!(await handleRefreshMethods())) {
          setMfaLogin({
            pending: true,
          });
        }
        setIsVerifyingCode(false);
        return;
      }
      await onSignedIn();
    } catch (error) {
      console.error(error);
      setLoginFailure(organizationLoginFailedMessage);
    }
  };
  const emailRef = useRef("");
  const { isQueued, requestSend, cancelQueuedSend } = useQueuedSend({
    isReady: isCaptchaSolved,
    isBusy: isVerifyingCode || hasCaptchaError || passkeySignIn.signingIn,
    send: () => {
      if (email === emailRef.current) {
        requestLoginCode();
      }
    },
  });
  const handleCloudLoginCaptchaError = useCallback(() => {
    setHasCaptchaError(true);
    cancelQueuedSend();
  }, [cancelQueuedSend]);
  return {
    loginFailure,
    setLoginFailure,
    email,
    setEmail,
    isCaptchaRequired,
    refreshKey,
    hasCaptchaError,
    updateTurnstileSkipped,
    handleCaptchaToken,
    isCodeSent,
    setIsCodeSent,
    loginCode,
    setLoginCode,
    isVerifyingCode,
    setIsVerifyingCode,
    useAltLogin,
    setUseAltLogin,
    isSsoSelected,
    setIsSsoSelected,
    emailLoginRequested,
    setEmailLoginRequested,
    unverifiedOrg,
    isSubmitting,
    mfaLogin,
    setMfaLogin,
    pendingTrust,
    setPendingTrust,
    loginCodeInputRef,
    emailInputRef,
    handleRefreshMethods,
    readConnectionTrust,
    handleVerified,
    readMfaFromURL,
    onSignedIn,
    passkeySignIn,
    resendVerificationEmail,
    verifyLoginCode,
    emailRef,
    isQueued,
    requestSend,
    cancelQueuedSend,
    handleCloudLoginCaptchaError,
  };
}
