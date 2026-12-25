import { OrgLoginPanel } from "./OrgLoginPanel.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { CONNECTION_TRUST_DESTINATION_KEY } from "../authentication/authenticationConstants.js";
import { organizationLoginFailedMessage } from "./organizationLoginFailedMessage.js";
import { getLoginErrorMessage } from "../authentication/getLoginErrorMessage.js";
import { isUserCancelledError } from "../../shared/utils/isUserCancelledError.js";
import { requestLoginOptions } from "../authentication/requestLoginOptions.js";
import { useQueuedSend } from "../account/useQueuedSend.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { clearAllStorageEntries } from "../../services/storage/legacyStorage.js";
import { requestMfaEndpoint } from "../authentication/requestMfaEndpoint.js";
import { isPasskeySupported } from "../authentication/MfaVerificationForm.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import {
  startRegistration,
  startAuthentication,
  WebAuthnAbortService,
} from "@simplewebauthn/browser";
import { postPasskeyLogin } from "../authentication/postPasskeyLogin.js";
import { TrustConnection } from "../authentication/TrustConnection.jsx";
import { MfaLogin } from "../authentication/MfaLogin.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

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

export function OrganizationLogin({
  hostConfig,
  onLoggedIn,
  defaultEmail = "",
  allowChangeEmail = true,
}) {
  const [loginFailure, setLoginFailure] = useState(null);
  const [email, setEmail] = useState(defaultEmail);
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
  const chatRuntimeContext = useChatRuntimeContext();
  const { user } = useHostedUser();
  const { i18n, _: translate } = useLingui();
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
    const uRL = new URL(window.location.href);
    if (uRL.searchParams.has("connectionTrust")) {
      uRL.searchParams.delete("connectionTrust");
      window.history.replaceState(null, "", uRL.toString());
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
    const uRL = new URL(window.location.href);
    uRL.searchParams.set("mfa", "1");
    window.history.replaceState(null, "", uRL.toString());
  };
  const readMfaFromURL = () => {
    const uRL = new URL(window.location.href);
    if (uRL.searchParams.has("mfa")) {
      uRL.searchParams.delete("mfa");
      window.history.replaceState(null, "", uRL.toString());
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
  const isEmailLoginAllowed = hostConfig.allowLoginWithEmail || emailLoginRequested;
  const canChooseLoginMethod = !useAltLogin && !isCodeSent && !mfaLogin && !emailLoginRequested;
  const isOwnerEmailLinkVisible =
    !hostConfig.allowLoginWithEmail && !emailLoginRequested && !isSsoSelected;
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
  const requestLoginEmail = () => {
    if (email) {
      emailRef.current = email;
      requestSend();
    }
  };
  const handleCloudLoginCaptchaError = useCallback(() => {
    setHasCaptchaError(true);
    cancelQueuedSend();
  }, [cancelQueuedSend]);
  const signingIn = isVerifyingCode || passkeySignIn.signingIn;
  const allowPublicUse = hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp;
  let message = <Trans id="11JwGr" /* Login with email */ />;
  if (isQueued) {
    message = <Trans id="QOq-NN" /* Verifying… */ />;
  } else if (allowPublicUse) {
    message = <Trans id="FK_gUg" /* Login / Signup */ />;
  }
  const loginErrorMessage = loginFailure || passkeySignIn.error;
  if (pendingTrust) {
    return (
      <Stack mx="auto" fullWidth maxWidth="md">
        <TrustConnection
          maskedEmail={pendingTrust.maskedEmail}
          connectionType={pendingTrust.connectionType}
          connectionName={pendingTrust.connectionName}
          onVerified={handleVerified}
          onStartOver={() => {
            setPendingTrust(null);
            readConnectionTrust();
          }}
        />
      </Stack>
    );
  }
  if (mfaLogin) {
    return (
      <Stack mx="auto" fullWidth maxWidth="md">
        <MfaLogin
          workspaceName={hostConfig.name}
          adminContactEmail={mfaLogin.adminContactEmail}
          methods={mfaLogin.methods}
          onRefreshMethods={handleRefreshMethods}
          lostAccessHelp={mfaLogin.lostAccessHelp}
          onStartOver={() => {
            setMfaLogin(null);
            setLoginCode("");
            setIsCodeSent(false);
            setIsVerifyingCode(false);
            setLoginFailure("");
            readMfaFromURL();
            window.sessionStorage.removeItem(CONNECTION_TRUST_DESTINATION_KEY);
          }}
          onVerified={(event) => {
            readMfaFromURL();
            const redirectPath =
              event?.redirectPath ||
              window.sessionStorage.getItem(CONNECTION_TRUST_DESTINATION_KEY);
            window.sessionStorage.removeItem(CONNECTION_TRUST_DESTINATION_KEY);
            if (redirectPath) {
              window.location.href = redirectPath;
              return;
            }
            onSignedIn();
          }}
        />
      </Stack>
    );
  }
  return (
    <OrgLoginPanel
      isSsoSelected={isSsoSelected}
      hostConfig={hostConfig}
      canChooseLoginMethod={canChooseLoginMethod}
      showEmailLogin={isEmailLoginAllowed}
      isCodeSent={isCodeSent}
      email={email}
      loginCodeInputRef={loginCodeInputRef}
      isBusy={isVerifyingCode}
      loginCode={loginCode}
      setLoginCode={setLoginCode}
      verifyLoginCode={verifyLoginCode}
      useAltLogin={useAltLogin}
      setUseAltLogin={setUseAltLogin}
      setIsCodeSent={setIsCodeSent}
      organizationLoginFailedMessage={loginFailure}
      emailInputRef={emailInputRef}
      passkeySignIn={passkeySignIn}
      signingIn={signingIn}
      allowChangeEmail={allowChangeEmail}
      setEmail={setEmail}
      cancelQueuedSend={cancelQueuedSend}
      requestLoginEmail={requestLoginEmail}
      isCaptchaRequired={isCaptchaRequired}
      handleCloudLoginCaptchaVerify={handleCaptchaToken}
      handleCloudLoginCaptchaOff={updateTurnstileSkipped}
      handleCloudLoginCaptchaError={handleCloudLoginCaptchaError}
      refreshKey={refreshKey}
      unverifiedOrg={unverifiedOrg}
      onResendVerification={resendVerificationEmail}
      isSubmitting={isSubmitting}
      loginErrorMessage={loginErrorMessage}
      isQueued={isQueued}
      hasCaptchaError={hasCaptchaError}
      message={message}
      emailLoginRequested={emailLoginRequested}
      setEmailLoginRequested={setEmailLoginRequested}
      setLoginFailure={setLoginFailure}
      setIsSsoSelected={setIsSsoSelected}
      isOwnerEmailLinkVisible={isOwnerEmailLinkVisible}
    />
  );
}
