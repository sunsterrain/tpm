import { OrgLoginPanel } from "./OrganizationLoginViews/OrgLoginPanel.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  CONNECTION_TRUST_DESTINATION_KEY,
  organizationLoginFailedMessage,
  getLoginErrorMessage,
  requestLoginOptions,
  isUserCancelledError,
} from "../ChatPage.jsx";
import { handleIsReadyIsBusy } from "../account/CloudLoginForm.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { clearAllStorageEntries } from "../ChatUtilities.jsx";
import {
  handlePathBody,
  isPasskeySupported,
} from "../account/MfaVerificationForm.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import {
  startRegistration,
  startAuthentication,
  WebAuthnAbortService,
} from "@simplewebauthn/browser";
import { postPasskeyLogin } from "./postPasskeyLogin.jsx";
import { TrustConnection } from "./TrustConnection.jsx";
import { MfaLogin } from "./MfaLogin.jsx";
import "./OrgLoginSsoConnectionButton.jsx";
import "./OrgLoginGoogleButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function OrganizationLogin({
  hostConfig,
  onLoggedIn,
  defaultEmail = "",
  allowChangeEmail = true,
}) {
  const [organizationLoginFailedMessage2, setOrganizationLoginFailedMessage2] =
    useState(null);
  const [email, setEmail] = useState(defaultEmail);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [text, setText] = useState("");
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
  const isMissing = !!hostConfig.emailLoginCaptchaRequired;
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
  const isMissing2 = !isMissing || turnstileSkipped || !!cfToken;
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
    const { ok, json } = await handlePathBody({
      path: "/login",
      method: "GET",
    });
    return !!ok && !!json.pending && (set_(json), true);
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
          const data = await response.json();
          if (response.ok && data.pending) {
            setPendingTrust(data);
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
    if (isMissing2 && email) {
      if (isMissing) {
        setCfToken("");
        setHasCaptchaError(false);
        setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
      }
      try {
        setIsM(true);
        setOrganizationLoginFailedMessage2("");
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
            ...(isMissing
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
          setOrganizationLoginFailedMessage2(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(organizationLoginFailedMessage),
          );
          setIsM(false);
          return;
        }
        if (!response.ok) {
          setOrganizationLoginFailedMessage2(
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
        setOrganizationLoginFailedMessage2(organizationLoginFailedMessage);
      }
      setIsM(false);
    }
  };
  const handleThemedButtonClick = async () => {
    try {
      setIsSubmitting(true);
      setOrganizationLoginFailedMessage2("");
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
        setOrganizationLoginFailedMessage2(
          responseData.userMessage || organizationLoginFailedMessage,
        );
        return;
      }
      if (!response.ok) {
        setOrganizationLoginFailedMessage2(organizationLoginFailedMessage);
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
      setOrganizationLoginFailedMessage2(organizationLoginFailedMessage);
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleThemedButtonClick2 = async () => {
    try {
      setIsM(true);
      setOrganizationLoginFailedMessage2("");
      const response = await fetch("/api/hosted-users/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          code: text,
          orgID: hostConfig.orgID,
        }),
        credentials: "include",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setOrganizationLoginFailedMessage2(
          responseData.userMessage || organizationLoginFailedMessage,
        );
        setIsM(false);
        return;
      }
      if (!response.ok) {
        setOrganizationLoginFailedMessage2(organizationLoginFailedMessage);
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
      setOrganizationLoginFailedMessage2(organizationLoginFailedMessage);
    }
  };
  const el = hostConfig.allowLoginWithEmail || emailLoginRequested;
  const isMissing3 = !useAltLogin && !isCodeSent && !_ && !emailLoginRequested;
  const isMissing4 =
    !hostConfig.allowLoginWithEmail && !emailLoginRequested && !isSsoSelected;
  const passkeySignIn = (function ({ enabled, onSignedIn, onAttemptStart }) {
    const [passkeysSupported, setPasskeysSupported] = useState(true);
    const [signingIn, setSigningIn] = useState(false);
    const [loginErrorMessage, setLoginErrorMessage] = useState("");
    const [count, setCount] = useState(0);
    const attemptRef = useRef(0);
    const isSigningInRef = useRef(false);
    const refreshTimerRef = useRef(null);
    const onSignedInRef = useRef(onSignedIn);
    onSignedInRef.current = onSignedIn;
    const onAttemptStartRef = useRef(onAttemptStart);
    onAttemptStartRef.current = onAttemptStart;
    const updateCount = useCallback(
      () => setCount((previousCount) => previousCount + 1),
      [],
    );
    useEffect(() => {
      setPasskeysSupported(isPasskeySupported());
    }, []);
    const isMissing = !!enabled && passkeysSupported;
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
        return ok
          ? (onSignedInRef.current?.(), true)
          : (setSigningIn(false),
            setLoginErrorMessage(getLoginErrorMessage(json)),
            updateCount(),
            false);
      },
      [updateCount],
    );
    useEffect(() => {
      if (!isMissing) return;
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
          document.addEventListener(
            "visibilitychange",
            handleVisibilitychange,
            {
              once: true,
            },
          );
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
        const setTimeoutResult = setTimeout(
          handleVisibilitychange,
          1e3 * refreshDelaySeconds,
        );
        refreshTimerRef.current = setTimeoutResult;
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
        clearTimeout(setTimeoutResult);
        if (!isSigningIn()) {
          await finishPasskeySignIn(startAuthenticationResult);
        }
      })();
      return () => {
        isCancelled = true;
        clearTimeout(refreshTimerRef.current);
        document.removeEventListener(
          "visibilitychange",
          handleVisibilitychange,
        );
        WebAuthnAbortService.cancelCeremony();
      };
    }, [isMissing, count, updateCount, finishPasskeySignIn]);
    return {
      available: isMissing,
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
  })({
    enabled:
      hostConfig.allowPasskeyLogin &&
      hostConfig.allowLoginWithEmail &&
      !!allowChangeEmail &&
      !isSsoSelected &&
      !isCodeSent &&
      !_,
    onSignedIn,
    onAttemptStart: () => setOrganizationLoginFailedMessage2(""),
  });
  const emailRef = useRef("");
  const { isQueued, requestSend, cancelQueuedSend } = handleIsReadyIsBusy({
    isReady: isMissing2,
    isBusy: isM || hasCaptchaError || passkeySignIn.signingIn,
    send: () => {
      if (email === emailRef.current) {
        requestLoginCode();
      }
    },
  });
  const handleThemedButtonClick3 = () => {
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
  const organizationLoginFailedMessage3 =
    organizationLoginFailedMessage2 || passkeySignIn.error;
  if (pendingTrust) {
    return (
      <Stack mx="auto" fullWidth className="max-w-md">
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
      <Stack mx="auto" fullWidth className="max-w-md">
        <MfaLogin
          workspaceName={hostConfig.name}
          adminContactEmail={_.adminContactEmail}
          methods={_.methods}
          onRefreshMethods={handleRefreshMethods}
          lostAccessHelp={_.lostAccessHelp}
          onStartOver={() => {
            set_(null);
            setText("");
            setIsCodeSent(false);
            setIsM(false);
            setOrganizationLoginFailedMessage2("");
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
      isMissing={isMissing3}
      showEmailLogin={el}
      value2={isCodeSent}
      r={email}
      styledTextInputRef={ref}
      m={isM}
      value5={text}
      setText={setText}
      handleThemedButtonClick={handleThemedButtonClick2}
      p={useAltLogin}
      setFlag={setUseAltLogin}
      d={setIsCodeSent}
      organizationLoginFailedMessage={organizationLoginFailedMessage2}
      styledTextInputRef2={styledTextInputRef}
      passkeySignIn={passkeySignIn}
      signingIn={signingIn}
      allowChangeEmail={allowChangeEmail}
      setState={setEmail}
      cancelQueuedSend={cancelQueuedSend}
      handleThemedButtonClick2={handleThemedButtonClick3}
      isMissing2={isMissing}
      handleCloudLoginCaptchaVerify={updateText}
      handleCloudLoginCaptchaOff={updateTurnstileSkipped}
      handleCloudLoginCaptchaError={handleCloudLoginCaptchaError}
      refreshKey={refreshKey}
      y={unverifiedOrg}
      handleThemedButtonClick3={handleThemedButtonClick}
      isSubmitting={isSubmitting}
      organizationLoginFailedMessage2={organizationLoginFailedMessage3}
      isQueued={isQueued}
      hasCaptchaError={hasCaptchaError}
      message={message}
      value9={emailLoginRequested}
      setEmailLoginRequested={setEmailLoginRequested}
      setState2={setOrganizationLoginFailedMessage2}
      setFlag2={setIsSsoSelected}
      isMissing3={isMissing4}
    />
  );
}
