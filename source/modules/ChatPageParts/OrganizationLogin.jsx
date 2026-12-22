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
  const [organizationLoginFailedMessage2, setState] = useState(null);
  const [email, setState2] = useState(defaultEmail);
  const [flag, setFlag] = useState(false);
  const [text, setText] = useState("");
  const [isM, setFlag2] = useState(false);
  const [useAltLogin, setFlag3] = useState(false);
  const [flag4, setFlag4] = useState(false);
  const [flag5, setFlag5] = useState(false);
  const [state3, setState3] = useState(null);
  const [flag6, setFlag6] = useState(false);
  const [_, callback] = useState(null);
  const [state4, setState4] = useState(null);
  const chatRuntimeContext = useChatRuntimeContext();
  const { user } = useHostedUser();
  const { i18n, _: _10 } = useLingui();
  const isMissing = !!hostConfig.emailLoginCaptchaRequired;
  const [cfToken, setText2] = useState("");
  const [turnstileSkipped, setTurnstileSkipped] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [flag8, setFlag8] = useState(false);
  const updateTurnstileSkipped = useCallback(
    () => setTurnstileSkipped(true),
    [],
  );
  const updateText = useCallback((text22) => {
    setText2(text22);
    if (text22) {
      setFlag8(false);
    }
  }, []);
  const isMissing2 = !isMissing || turnstileSkipped || !!cfToken;
  const ref = useRef(null);
  const styledTextInputRef = useRef(null);
  useEffect(() => {
    setState2(defaultEmail);
    setTimeout(() => {
      styledTextInputRef.current?.focus();
    }, []);
  }, [defaultEmail]);
  useEffect(() => {
    if (new URL(window.location.href).searchParams.get("trylogin")) {
      setFlag3(true);
    }
  }, []);
  const handleRefreshMethods = async () => {
    const { ok, json } = await handlePathBody({
      path: "/login",
      method: "GET",
    });
    return !!ok && !!json.pending && (callback(json), true);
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
            setState4(data);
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
      setState4(null);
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
  const callback6 = async () => {
    if (isMissing2 && email) {
      if (isMissing) {
        setText2("");
        setFlag8(false);
        setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
      }
      try {
        setFlag2(true);
        setState("");
        passkeySignIn.clearError();
        setState3(null);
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
            setState3({
              maskedAdminEmail: responseData.maskedAdminEmail,
              verificationEmailSent: false,
            });
            setFlag2(false);
            return;
          }
          setState(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(organizationLoginFailedMessage),
          );
          setFlag2(false);
          return;
        }
        if (!response.ok) {
          setState(i18n._(organizationLoginFailedMessage));
          setFlag2(false);
          return;
        }
        setFlag(true);
        setTimeout(() => {
          ref.current?.focus();
        }, 100);
      } catch (error) {
        console.error(error);
        setState(organizationLoginFailedMessage);
      }
      setFlag2(false);
    }
  };
  const handleThemedButtonClick = async () => {
    try {
      setFlag6(true);
      setState("");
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
        setState(responseData.userMessage || organizationLoginFailedMessage);
        return;
      }
      if (!response.ok) {
        setState(organizationLoginFailedMessage);
        return;
      }
      setState3((previousState) =>
        previousState
          ? {
              ...previousState,
              verificationEmailSent: true,
            }
          : previousState,
      );
    } catch (error) {
      console.error(error);
      setState(organizationLoginFailedMessage);
    } finally {
      setFlag6(false);
    }
  };
  const handleThemedButtonClick2 = async () => {
    try {
      setFlag2(true);
      setState("");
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
        setState(responseData.userMessage || organizationLoginFailedMessage);
        setFlag2(false);
        return;
      }
      if (!response.ok) {
        setState(organizationLoginFailedMessage);
        setFlag2(false);
        return;
      }
      if ((await response.json().catch(() => ({}))).mfaRequired) {
        if (!(await handleRefreshMethods())) {
          callback({
            pending: true,
          });
        }
        setFlag2(false);
        return;
      }
      await onSignedIn();
    } catch (error) {
      console.error(error);
      setState(organizationLoginFailedMessage);
    }
  };
  const el = hostConfig.allowLoginWithEmail || flag5;
  const isMissing3 = !useAltLogin && !flag && !_ && !flag5;
  const isMissing4 = !hostConfig.allowLoginWithEmail && !flag5 && !flag4;
  const passkeySignIn = (function ({ enabled, onSignedIn, onAttemptStart }) {
    const [flag9, setFlag] = useState(true);
    const [signingIn, setFlag10] = useState(false);
    const [loginErrorMessage, setText] = useState("");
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
      setFlag(isPasskeySupported());
    }, []);
    const isMissing = !!enabled && flag9;
    const callback8 = useCallback(
      async (startAuthenticationResult) => {
        setFlag10(true);
        setText("");
        onAttemptStartRef.current?.();
        const { ok, json } = await postPasskeyLogin({
          path: "/verify",
          body: {
            credential: startAuthenticationResult,
          },
        });
        return ok
          ? (onSignedInRef.current?.(), true)
          : (setFlag10(false),
            setText(getLoginErrorMessage(json)),
            updateCount(),
            false);
      },
      [updateCount],
    );
    useEffect(() => {
      if (!isMissing) return;
      let flag11 = false;
      const current = attemptRef.current;
      const isSigningIn = () =>
        flag11 || isSigningInRef.current || attemptRef.current !== current;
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
        const value3 = Math.max((json.expiresInSeconds || 0) - 30, 30);
        clearTimeout(refreshTimerRef.current);
        const setTimeoutResult = setTimeout(
          handleVisibilitychange,
          1e3 * value3,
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
          await callback8(startAuthenticationResult);
        }
      })();
      return () => {
        flag11 = true;
        clearTimeout(refreshTimerRef.current);
        document.removeEventListener(
          "visibilitychange",
          handleVisibilitychange,
        );
        WebAuthnAbortService.cancelCeremony();
      };
    }, [isMissing, count, updateCount, callback8]);
    return {
      available: isMissing,
      signingIn,
      error: loginErrorMessage,
      signInWithPasskey: async () => {
        attemptRef.current += 1;
        isSigningInRef.current = true;
        clearTimeout(refreshTimerRef.current);
        setFlag10(true);
        setText("");
        onAttemptStartRef.current?.();
        WebAuthnAbortService.cancelCeremony();
        let flag11 = false;
        try {
          let startAuthenticationResult;
          const { ok, json } = await requestLoginOptions();
          if (!ok) {
            setFlag10(false);
            setText(getLoginErrorMessage(json));
            return;
          }
          try {
            startAuthenticationResult = await startAuthentication({
              optionsJSON: json.options,
            });
          } catch (error) {
            setFlag10(false);
            if (!isUserCancelledError(error)) {
              console.error(error);
              setText(getLoginErrorMessage(null));
            }
            return;
          }
          flag11 = await callback8(startAuthenticationResult);
        } finally {
          isSigningInRef.current = false;
          if (!flag11) {
            updateCount();
          }
        }
      },
      clearError: () => setText(""),
    };
  })({
    enabled:
      hostConfig.allowPasskeyLogin &&
      hostConfig.allowLoginWithEmail &&
      !!allowChangeEmail &&
      !flag4 &&
      !flag &&
      !_,
    onSignedIn,
    onAttemptStart: () => setState(""),
  });
  const emailRef = useRef("");
  const { isQueued, requestSend, cancelQueuedSend } = handleIsReadyIsBusy({
    isReady: isMissing2,
    isBusy: isM || flag8 || passkeySignIn.signingIn,
    send: () => {
      if (email === emailRef.current) {
        callback6();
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
    setFlag8(true);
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
  if (state4) {
    return (
      <Stack mx="auto" fullWidth className="max-w-md">
        <TrustConnection
          maskedEmail={state4.maskedEmail}
          connectionType={state4.connectionType}
          connectionName={state4.connectionName}
          onVerified={handleVerified}
          onStartOver={() => {
            setState4(null);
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
            callback(null);
            setText("");
            setFlag(false);
            setFlag2(false);
            setState("");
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
      value={flag4}
      hostConfig={hostConfig}
      isMissing={isMissing3}
      el={el}
      value2={flag}
      r={email}
      styledTextInputRef={ref}
      m={isM}
      value5={text}
      setText={setText}
      handleThemedButtonClick={handleThemedButtonClick2}
      p={useAltLogin}
      setFlag={setFlag3}
      d={setFlag}
      organizationLoginFailedMessage={organizationLoginFailedMessage2}
      styledTextInputRef2={styledTextInputRef}
      passkeySignIn={passkeySignIn}
      signingIn={signingIn}
      allowChangeEmail={allowChangeEmail}
      setState={setState2}
      cancelQueuedSend={cancelQueuedSend}
      handleThemedButtonClick2={handleThemedButtonClick3}
      isMissing2={isMissing}
      handleCloudLoginCaptchaVerify={updateText}
      handleCloudLoginCaptchaOff={updateTurnstileSkipped}
      handleCloudLoginCaptchaError={handleCloudLoginCaptchaError}
      refreshKey={refreshKey}
      y={state3}
      handleThemedButtonClick3={handleThemedButtonClick}
      N10={flag6}
      organizationLoginFailedMessage2={organizationLoginFailedMessage3}
      isQueued={isQueued}
      W10={flag8}
      message={message}
      value9={flag5}
      w={setFlag5}
      setState2={setState}
      setFlag2={setFlag4}
      isMissing3={isMissing4}
    />
  );
}
