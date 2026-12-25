import { OrgLoginPanel } from "./OrgLoginPanel.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { CONNECTION_TRUST_DESTINATION_KEY } from "../authentication/authenticationConstants.js";
import { organizationLoginFailedMessage } from "./organizationLoginFailedMessage.js";
import { getLoginErrorMessage } from "../authentication/getLoginErrorMessage.js";
import { isUserCancelledError } from "../../shared/utils/isUserCancelledError.js";
import { requestLoginOptions } from "../chat/ChatPage.jsx";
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
  const updateCount = useCallback(
    () => setAttempt((previousCount) => previousCount + 1),
    [],
  );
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
      let startAuthenticationResult;
      if (!(await startRegistration()) || isSigningIn()) return;
      const { ok, json } = await requestLoginOptions();
      if (!ok || isSigningIn()) return;
      const refreshDelaySeconds = Math.max(
        (json.expiresInSeconds || 0) - 30,
        30,
      );
      clearTimeout(refreshTimerRef.current);
      const timeoutID = setTimeout(
        handleVisibilitychange,
        1e3 * refreshDelaySeconds,
      );
      refreshTimerRef.current = timeoutID;
      try {
        startAuthenticationResult = await startAuthentication({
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
        await finishPasskeySignIn(startAuthenticationResult);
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
        let startAuthenticationResult;
        const { ok, json } = await requestLoginOptions();
        if (!ok) {
          setSigningIn(false);
          setLoginErrorMessage(getLoginErrorMessage(json));
          return;
        }
        try {
          startAuthenticationResult = await startAuthentication({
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
        hasSignedIn = await finishPasskeySignIn(startAuthenticationResult);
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
  const [organizationLoginFailedMessage2, setOrganizationLoginFailedMessage] =
    useState(null);
  const [email, setEmail] = useState(defaultEmail);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [loginCode, setLoginCode] = useState("");
  const [isM, setIsM] = useState(false);
  const [useAltLogin, setUseAltLogin] = useState(false);
  const [isSsoSelected, setIsSsoSelected] = useState(false);
  const [emailLoginRequested, setEmailLoginRequested] = useState(false);
  const [unverifiedOrg, setUnverifiedOrg] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [_, set_] = useState(null);
  const [pendingTrust, setPendingTrust] = useState(null);
  const chatRuntimeContext = useChatRuntimeContext();
  const { user } = useHostedUser();
  const { i18n, _: translate } = useLingui();
  const isCaptchaRequired = !!hostConfig.emailLoginCaptchaRequired;
  const [cfToken, setCfToken] = useState("");
  const [turnstileSkipped, setTurnstileSkipped] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [hasCaptchaError, setHasCaptchaError] = useState(false);
  const updateTurnstileSkipped = useCallback(
    () => setTurnstileSkipped(true),
    [],
  );
  const updateText = useCallback((token) => {
    setCfToken(token);
    if (token) {
      setHasCaptchaError(false);
    }
  }, []);
  const isCaptchaSolved = !isCaptchaRequired || turnstileSkipped || !!cfToken;
  const ref = useRef(null);
  const styledTextInputRef = useRef(null);
  useEffect(() => {
    setEmail(defaultEmail);
    setTimeout(() => {
      styledTextInputRef.current?.focus();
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
    set_(json);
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
    const redirectPath2 =
      redirectPath ||
      (() => {
        const storedValue = window.localStorage.getItem("returnURL");
        if (!storedValue) return null;
        try {
          return new URL(storedValue, window.location.origin).origin ===
            window.location.origin
            ? storedValue
            : null;
        } catch {
          return null;
        }
      })();
    if (mfaRequired) {
      if (redirectPath2) {
        window.sessionStorage.setItem(
          CONNECTION_TRUST_DESTINATION_KEY,
          redirectPath2,
        );
      }
      handleReplaceState();
      setPendingTrust(null);
      await handleRefreshMethods();
      return;
    }
    if (redirectPath2) {
      window.location.href = redirectPath2;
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
        setIsM(true);
        setOrganizationLoginFailedMessage("");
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
            setIsM(false);
            return;
          }
          setOrganizationLoginFailedMessage(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(organizationLoginFailedMessage),
          );
          setIsM(false);
          return;
        }
        if (!response.ok) {
          setOrganizationLoginFailedMessage(
            i18n._(organizationLoginFailedMessage),
          );
          setIsM(false);
          return;
        }
        setIsCodeSent(true);
        setTimeout(() => {
          ref.current?.focus();
        }, 100);
      } catch (error) {
        console.error(error);
        setOrganizationLoginFailedMessage(organizationLoginFailedMessage);
      }
      setIsM(false);
    }
  };
  const handleThemedButtonClick = async () => {
    try {
      setIsSubmitting(true);
      setOrganizationLoginFailedMessage("");
      const response = await fetch(
        "/api/hosted-users/resend-org-verification",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            orgID: hostConfig.orgID,
          }),
        },
      );
      if (response.status >= 400) {
        const responseData = await response.json();
        setOrganizationLoginFailedMessage(
          responseData.userMessage || organizationLoginFailedMessage,
        );
        return;
      }
      if (!response.ok) {
        setOrganizationLoginFailedMessage(organizationLoginFailedMessage);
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
      setOrganizationLoginFailedMessage(organizationLoginFailedMessage);
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleThemedButtonClick2 = async () => {
    try {
      setIsM(true);
      setOrganizationLoginFailedMessage("");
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
        setOrganizationLoginFailedMessage(
          responseData.userMessage || organizationLoginFailedMessage,
        );
        setIsM(false);
        return;
      }
      if (!response.ok) {
        setOrganizationLoginFailedMessage(organizationLoginFailedMessage);
        setIsM(false);
        return;
      }
      if ((await response.json().catch(() => ({}))).mfaRequired) {
        if (!(await handleRefreshMethods())) {
          set_({
            pending: true,
          });
        }
        setIsM(false);
        return;
      }
      await onSignedIn();
    } catch (error) {
      console.error(error);
      setOrganizationLoginFailedMessage(organizationLoginFailedMessage);
    }
  };
  const isEmailLoginAllowed =
    hostConfig.allowLoginWithEmail || emailLoginRequested;
  const canChooseLoginMethod =
    !useAltLogin && !isCodeSent && !_ && !emailLoginRequested;
  const isOwnerEmailLinkVisible =
    !hostConfig.allowLoginWithEmail && !emailLoginRequested && !isSsoSelected;
  const passkeySignIn = usePasskeySignIn({
    enabled:
      hostConfig.allowPasskeyLogin &&
      hostConfig.allowLoginWithEmail &&
      !!allowChangeEmail &&
      !isSsoSelected &&
      !isCodeSent &&
      !_,
    onSignedIn,
    onAttemptStart: () => setOrganizationLoginFailedMessage(""),
  });
  const emailRef = useRef("");
  const { isQueued, requestSend, cancelQueuedSend } = useQueuedSend({
    isReady: isCaptchaSolved,
    isBusy: isM || hasCaptchaError || passkeySignIn.signingIn,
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
  const signingIn = isM || passkeySignIn.signingIn;
  const allowPublicUse =
    hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp;
  let message = <Trans id="11JwGr" /* Login with email */ />;
  if (isQueued) {
    message = <Trans id="QOq-NN" /* Verifying… */ />;
  } else if (allowPublicUse) {
    message = <Trans id="FK_gUg" /* Login / Signup */ />;
  }
  const loginErrorMessage =
    organizationLoginFailedMessage2 || passkeySignIn.error;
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
  if (_) {
    return (
      <Stack mx="auto" fullWidth maxWidth="md">
        <MfaLogin
          workspaceName={hostConfig.name}
          adminContactEmail={_.adminContactEmail}
          methods={_.methods}
          onRefreshMethods={handleRefreshMethods}
          lostAccessHelp={_.lostAccessHelp}
          onStartOver={() => {
            set_(null);
            setLoginCode("");
            setIsCodeSent(false);
            setIsM(false);
            setOrganizationLoginFailedMessage("");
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
      value={isSsoSelected}
      hostConfig={hostConfig}
      canChooseLoginMethod={canChooseLoginMethod}
      showEmailLogin={isEmailLoginAllowed}
      isCodeSent={isCodeSent}
      r={email}
      styledTextInputRef={ref}
      m={isM}
      loginCode={loginCode}
      setText={setLoginCode}
      handleThemedButtonClick={handleThemedButtonClick2}
      p={useAltLogin}
      setUseAltLogin={setUseAltLogin}
      d={setIsCodeSent}
      organizationLoginFailedMessage={organizationLoginFailedMessage2}
      styledTextInputRef2={styledTextInputRef}
      passkeySignIn={passkeySignIn}
      signingIn={signingIn}
      allowChangeEmail={allowChangeEmail}
      setState={setEmail}
      cancelQueuedSend={cancelQueuedSend}
      requestLoginEmail={requestLoginEmail}
      isCaptchaRequired={isCaptchaRequired}
      handleCloudLoginCaptchaVerify={updateText}
      handleCloudLoginCaptchaOff={updateTurnstileSkipped}
      handleCloudLoginCaptchaError={handleCloudLoginCaptchaError}
      refreshKey={refreshKey}
      y={unverifiedOrg}
      handleThemedButtonClick3={handleThemedButtonClick}
      isSubmitting={isSubmitting}
      loginErrorMessage={loginErrorMessage}
      isQueued={isQueued}
      hasCaptchaError={hasCaptchaError}
      message={message}
      emailLoginRequested={emailLoginRequested}
      setEmailLoginRequested={setEmailLoginRequested}
      setOrganizationLoginFailedMessage={setOrganizationLoginFailedMessage}
      setIsSsoSelected={setIsSsoSelected}
      isOwnerEmailLinkVisible={isOwnerEmailLinkVisible}
    />
  );
}
