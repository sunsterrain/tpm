import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import type { I18n } from "@lingui/core";
import { useState, useCallback, useRef, useEffect } from "react";
import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.ts";
import { CONNECTION_TRUST_DESTINATION_KEY } from "../authentication/authenticationConstants.ts";
import { clearAllStorageEntries } from "../../services/storage/legacyStorage.ts";
import { useQueuedSend } from "../account/useQueuedSend.ts";
import { isPasskeySupported } from "../authentication/MfaVerificationForm.tsx";
import { postPasskeyLogin } from "../authentication/postPasskeyLogin.ts";
import { getLoginErrorMessage } from "../authentication/getLoginErrorMessage.ts";
import {
  browserSupportsWebAuthnAutofill,
  startAuthentication,
  WebAuthnAbortService,
} from "@simplewebauthn/browser";
import { requestLoginOptions } from "../authentication/requestLoginOptions.ts";
import { isUserCancelledError } from "../../shared/utils/isUserCancelledError.ts";
import { createEmailCodeLogin } from "./createEmailCodeLogin.ts";
import type { HostConfig } from "../../shared/types";

function usePasskeySignIn({
  enabled,
  onSignedIn,
  onAttemptStart,
}: {
  enabled: boolean;
  onSignedIn: () => Promise<void>;
  onAttemptStart: () => void;
}) {
  const [passkeysSupported, setPasskeysSupported] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [loginErrorMessage, setLoginErrorMessage] = useState("");
  const [attempt, setAttempt] = useState(0);
  const attemptRef = useRef(0);
  const isSigningInRef = useRef(false);
  const refreshTimerRef = useRef<ReturnType<typeof setTimeout>>(null!);
  const onSignedInRef = useRef(onSignedIn);
  onSignedInRef.current = onSignedIn;
  const onAttemptStartRef = useRef(onAttemptStart);
  onAttemptStartRef.current = onAttemptStart;
  const updateCount = useCallback(() => setAttempt((previousCount) => previousCount + 1), []);
  useEffect(() => {
    setPasskeysSupported(isPasskeySupported());
  }, []);
  const isPasskeyLoginReady = !!enabled && passkeysSupported;
  const finishPasskeySignIn = useCallback(
    async (passkeyResponse: any) => {
      setSigningIn(true);
      setLoginErrorMessage("");
      onAttemptStartRef.current?.();
      const { ok, json } = await postPasskeyLogin({
        path: "/verify",
        body: {
          credential: passkeyResponse,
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
    if (!isPasskeyLoginReady) return;
    let isCancelled = false;
    const attempt = attemptRef.current;
    const isSigningIn = () =>
      isCancelled || isSigningInRef.current || attemptRef.current !== attempt;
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
      if (!(await browserSupportsWebAuthnAutofill()) || isSigningIn()) return;
      const { ok, json } = await requestLoginOptions();
      if (!ok || isSigningIn()) return;
      const refreshDelaySeconds = Math.max((json.expiresInSeconds || 0) - 30, 30);
      clearTimeout(refreshTimerRef.current);
      const timeoutID = setTimeout(handleVisibilitychange, 1000 * refreshDelaySeconds);
      refreshTimerRef.current = timeoutID;
      try {
        passkeyResponse = await startAuthentication({
          optionsJSON: json.options,
          useBrowserAutofill: true,
        });
      } catch (error) {
        if (!isUserCancelledError(error!)) {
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
  }, [isPasskeyLoginReady, attempt, updateCount, finishPasskeySignIn]);
  return {
    available: isPasskeyLoginReady,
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
          if (!isUserCancelledError(error!)) {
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
}: {
  defaultEmail: string;
  hostConfig: HostConfig;
  user: Record<string, any> | undefined | null;
  chatRuntimeContext: ChatRuntime;
  onLoggedIn: () => any;
  allowChangeEmail: boolean;
  i18n: I18n;
}) {
  const [loginFailure, setLoginFailure] = useState<string | null>(null);
  const [email, setEmail] = useState(defaultEmail);
  const isCaptchaRequired = !!hostConfig.emailLoginCaptchaRequired;
  const [cfToken, setCfToken] = useState("");
  const [turnstileSkipped, setTurnstileSkipped] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [hasCaptchaError, setHasCaptchaError] = useState(false);
  const updateTurnstileSkipped = useCallback(() => setTurnstileSkipped(true), []);
  const handleCaptchaToken = useCallback((token: string) => {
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
  const [unverifiedOrg, setUnverifiedOrg] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mfaLogin, setMfaLogin] = useState<any>(null);
  const [pendingTrust, setPendingTrust] = useState<any>(null);
  const loginCodeInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    setEmail(defaultEmail);
    setTimeout(() => {
      emailInputRef.current?.focus();
    }, [] as any);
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
        removeConnectionTrustFromURL();
      })();
    }
  }, []);
  const removeConnectionTrustFromURL = () => {
    const parsedURL = new URL(window.location.href);
    if (parsedURL.searchParams.has("connectionTrust")) {
      parsedURL.searchParams.delete("connectionTrust");
      window.history.replaceState(null, "", parsedURL.toString());
    }
  };
  const handleVerified = async ({
    redirectPath,
    mfaRequired,
  }: {
    redirectPath: any;
    mfaRequired: boolean;
  }) => {
    removeConnectionTrustFromURL();
    const destination = redirectPath || readSafeReturnURL();
    if (mfaRequired) {
      if (destination) {
        window.sessionStorage.setItem(CONNECTION_TRUST_DESTINATION_KEY, destination);
      }
      addMfaToURL();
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
  const addMfaToURL = () => {
    const parsedURL = new URL(window.location.href);
    parsedURL.searchParams.set("mfa", "1");
    window.history.replaceState(null, "", parsedURL.toString());
  };
  const removeMfaFromURL = () => {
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
    }, 2000);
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
  const { requestLoginCode, resendVerificationEmail, verifyLoginCode } = createEmailCodeLogin({
    isCaptchaSolved,
    email,
    isCaptchaRequired,
    setCfToken,
    setHasCaptchaError,
    setRefreshKey,
    setIsVerifyingCode,
    setLoginFailure,
    passkeySignIn,
    setUnverifiedOrg,
    hostConfig,
    useAltLogin,
    cfToken,
    i18n,
    setIsCodeSent,
    loginCodeInputRef,
    setIsSubmitting,
    loginCode,
    handleRefreshMethods,
    setMfaLogin,
    onSignedIn,
  });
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
    removeConnectionTrustFromURL,
    handleVerified,
    removeMfaFromURL,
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

/** Everything the login screens share: what was typed, which step is open and how to continue. */
export type OrganizationSignIn = ReturnType<typeof useOrganizationSignIn>;
