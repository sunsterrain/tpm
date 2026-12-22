import { OrgLoginPanel } from "./OrganizationLoginViews/OrgLoginPanel.jsx";
import * as React from "react";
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
import { postPasskeyLogin } from "./handlePathBody2.jsx";
import { TrustConnection } from "./TrustConnection.jsx";
import { MfaLogin } from "./MfaLogin.jsx";
import "./OrgLoginSsoConnectionButtonView.jsx";
import "./OrgLoginGoogleButtonView.jsx";
import "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
export function OrganizationLogin({
  hostConfig,
  onLoggedIn,
  defaultEmail = "",
  allowChangeEmail = true,
}) {
  let [state, setState] = React.useState(null),
    [state2, setState2] = React.useState(defaultEmail),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false),
    [flag4, setFlag4] = React.useState(false),
    [flag5, setFlag5] = React.useState(false),
    [state3, setState3] = React.useState(null),
    [flag6, setFlag6] = React.useState(false),
    [_, callback] = React.useState(null),
    [state4, setState4] = React.useState(null),
    chatRuntimeContext = useChatRuntimeContext(),
    { user } = useHostedUser(),
    { i18n, _: _10 } = useLingui(),
    isMissing = !!hostConfig.emailLoginCaptchaRequired,
    [text2, setText2] = React.useState(""),
    [flag7, setFlag7] = React.useState(false),
    [refreshKey, setRefreshKey] = React.useState(0),
    [flag8, setFlag8] = React.useState(false),
    value = React.useCallback(() => setFlag7(true), []),
    value2 = React.useCallback((text22) => {
      setText2(text22);
      text22 && setFlag8(false);
    }, []),
    isMissing2 = !isMissing || flag7 || !!text2,
    ref = React.useRef(null),
    ref2 = React.useRef(null);
  React.useEffect(() => {
    setState2(defaultEmail);
    setTimeout(() => {
      ref2.current?.focus();
    }, []);
  }, [defaultEmail]);
  React.useEffect(() => {
    new URL(window.location.href).searchParams.get("trylogin") &&
      setFlag3(true);
  }, []);
  let handleRefreshMethods = async () => {
    let { ok: ok, json } = await handlePathBody({
      path: "/login",
      method: "GET",
    });
    return !!ok && !!json.pending && (callback(json), true);
  };
  React.useEffect(() => {
    new URL(window.location.href).searchParams.get("mfa")
      ? handleRefreshMethods()
      : window.sessionStorage.removeItem(CONNECTION_TRUST_DESTINATION_KEY);
  }, []);
  React.useEffect(() => {
    new URL(window.location.href).searchParams.get("connectionTrust") &&
      (async () => {
        try {
          let response = await fetch("/api/hosted-users/connection-trust"),
            data = await response.json();
          if (response.ok && data.pending) return void setState4(data);
        } catch (error) {
          console.error(error);
        }
        callback2();
      })();
  }, []);
  let callback2 = () => {
      let uRL = new URL(window.location.href);
      if (uRL.searchParams.has("connectionTrust")) {
        uRL.searchParams.delete("connectionTrust");
        window.history.replaceState(null, "", uRL.toString());
      }
    },
    handleVerified = async ({ redirectPath, mfaRequired }) => {
      callback2();
      let value3 =
        redirectPath ||
        (() => {
          let storedValue = window.localStorage.getItem("returnURL");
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
        value3 &&
          window.sessionStorage.setItem(
            CONNECTION_TRUST_DESTINATION_KEY,
            value3,
          );
        callback3();
        setState4(null);
        await handleRefreshMethods();
        return;
      }
      if (value3) {
        window.location.href = value3;
        return;
      }
      callback5();
    },
    callback3 = () => {
      let uRL = new URL(window.location.href);
      uRL.searchParams.set("mfa", "1");
      window.history.replaceState(null, "", uRL.toString());
    },
    callback4 = () => {
      let uRL = new URL(window.location.href);
      if (uRL.searchParams.has("mfa")) {
        uRL.searchParams.delete("mfa");
        window.history.replaceState(null, "", uRL.toString());
      }
    },
    callback5 = async () => {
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
    },
    callback6 = async () => {
      if (isMissing2 && state2) {
        if (isMissing) {
          setText2("");
          setFlag8(false);
          setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
        }
        try {
          setFlag2(true);
          setState("");
          value4.clearError();
          setState3(null);
          let storedValue = window.localStorage.getItem("SKIP_EMAIL"),
            response = await fetch("/api/hosted-users/login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email: state2,
                orgID: hostConfig.orgID,
                skipEmail: storedValue,
                useAltLogin: flag3,
                ...(isMissing
                  ? {
                      cfToken: text2,
                    }
                  : {}),
              }),
            });
          if (response.status >= 400) {
            let data = await response.json();
            if (data.error === "org_unverified") {
              setState3({
                maskedAdminEmail: data.maskedAdminEmail,
                verificationEmailSent: false,
              });
              setFlag2(false);
              return;
            }
            setState(
              handleI18nMessage({
                i18n,
                message: data.userMessage,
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
    },
    helper = async () => {
      try {
        setFlag6(true);
        setState("");
        let response = await fetch(
          "/api/hosted-users/resend-org-verification",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: state2,
              orgID: hostConfig.orgID,
            }),
          },
        );
        if (response.status >= 400) {
          let data = await response.json();
          setState(data.userMessage || organizationLoginFailedMessage);
          return;
        }
        if (!response.ok) return void setState(organizationLoginFailedMessage);
        setState3((previousState3) =>
          previousState3
            ? {
                ...previousState3,
                verificationEmailSent: true,
              }
            : previousState3,
        );
      } catch (error) {
        console.error(error);
        setState(organizationLoginFailedMessage);
      } finally {
        setFlag6(false);
      }
    },
    helper2 = async () => {
      try {
        setFlag2(true);
        setState("");
        let response = await fetch("/api/hosted-users/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: state2,
            code: text,
            orgID: hostConfig.orgID,
          }),
          credentials: "include",
        });
        if (response.status >= 400) {
          let data = await response.json();
          setState(data.userMessage || organizationLoginFailedMessage);
          setFlag2(false);
          return;
        }
        if (!response.ok) {
          setState(organizationLoginFailedMessage);
          setFlag2(false);
          return;
        }
        if ((await response.json().catch(() => ({}))).mfaRequired) {
          (await handleRefreshMethods()) ||
            callback({
              pending: true,
            });
          setFlag2(false);
          return;
        }
        await callback5();
      } catch (error) {
        console.error(error);
        setState(organizationLoginFailedMessage);
      }
    },
    el = hostConfig.allowLoginWithEmail || flag5,
    isMissing3 = !flag3 && !flag && !_ && !flag5,
    isMissing4 = !hostConfig.allowLoginWithEmail && !flag5 && !flag4,
    value4 = (function ({ enabled, onSignedIn, onAttemptStart }) {
      let [flag9, setFlag9] = React.useState(true),
        [flag10, setFlag10] = React.useState(false),
        [text3, setText3] = React.useState(""),
        [count, setCount] = React.useState(0),
        ref3 = React.useRef(0),
        ref4 = React.useRef(false),
        ref5 = React.useRef(null),
        ref6 = React.useRef(onSignedIn);
      ref6.current = onSignedIn;
      let ref7 = React.useRef(onAttemptStart);
      ref7.current = onAttemptStart;
      let callback7 = React.useCallback(
        () => setCount((previousCount) => previousCount + 1),
        [],
      );
      React.useEffect(() => {
        setFlag9(isPasskeySupported());
      }, []);
      let isMissing5 = !!enabled && flag9,
        callback8 = React.useCallback(
          async (value3) => {
            setFlag10(true);
            setText3("");
            ref7.current?.();
            let { ok: ok, json } = await postPasskeyLogin({
              path: "/verify",
              body: {
                credential: value3,
              },
            });
            return ok
              ? (ref6.current?.(), true)
              : (setFlag10(false),
                setText3(getLoginErrorMessage(json)),
                callback7(),
                false);
          },
          [callback7],
        );
      React.useEffect(() => {
        if (!isMissing5) return;
        let flag11 = false,
          current = ref3.current,
          callback9 = () => flag11 || ref4.current || ref3.current !== current,
          handleVisibilitychange = () => {
            if (!callback9()) {
              if (!document.hidden) return void callback7();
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
          if (!(await startRegistration()) || callback9()) return;
          let { ok: ok, json } = await requestLoginOptions();
          if (!ok || callback9()) return;
          let value3 = Math.max((json.expiresInSeconds || 0) - 30, 30);
          clearTimeout(ref5.current);
          let setTimeoutResult = setTimeout(
            handleVisibilitychange,
            1e3 * value3,
          );
          ref5.current = setTimeoutResult;
          try {
            startAuthenticationResult = await startAuthentication({
              optionsJSON: json.options,
              useBrowserAutofill: true,
            });
          } catch (error) {
            isUserCancelledError(error) || console.error(error);
            return;
          }
          clearTimeout(setTimeoutResult);
          callback9() || (await callback8(startAuthenticationResult));
        })();
        return () => {
          flag11 = true;
          clearTimeout(ref5.current);
          document.removeEventListener(
            "visibilitychange",
            handleVisibilitychange,
          );
          WebAuthnAbortService.cancelCeremony();
        };
      }, [isMissing5, count, callback7, callback8]);
      return {
        available: isMissing5,
        signingIn: flag10,
        error: text3,
        signInWithPasskey: async () => {
          ref3.current += 1;
          ref4.current = true;
          clearTimeout(ref5.current);
          setFlag10(true);
          setText3("");
          ref7.current?.();
          WebAuthnAbortService.cancelCeremony();
          let flag11 = false;
          try {
            let startAuthenticationResult,
              { ok: ok, json } = await requestLoginOptions();
            if (!ok) {
              setFlag10(false);
              setText3(getLoginErrorMessage(json));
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
                setText3(getLoginErrorMessage(null));
              }
              return;
            }
            flag11 = await callback8(startAuthenticationResult);
          } finally {
            ref4.current = false;
            flag11 || callback7();
          }
        },
        clearError: () => setText3(""),
      };
    })({
      enabled:
        hostConfig.allowPasskeyLogin &&
        hostConfig.allowLoginWithEmail &&
        !!allowChangeEmail &&
        !flag4 &&
        !flag &&
        !_,
      onSignedIn: callback5,
      onAttemptStart: () => setState(""),
    }),
    ref8 = React.useRef(""),
    { isQueued, requestSend, cancelQueuedSend } = handleIsReadyIsBusy({
      isReady: isMissing2,
      isBusy: flag2 || flag8 || value4.signingIn,
      send: () => {
        state2 === ref8.current && callback6();
      },
    }),
    helper3 = () => {
      if (state2) {
        ref8.current = state2;
        requestSend();
      }
    },
    value5 = React.useCallback(() => {
      setFlag8(true);
      cancelQueuedSend();
    }, [cancelQueuedSend]),
    value6 = flag2 || value4.signingIn,
    allowPublicUse =
      hostConfig.allowPublicUse && hostConfig.publicModeAllowSignUp,
    value7 = <Trans id="11JwGr" />;
  isQueued
    ? (value7 = <Trans id="QOq-NN" />)
    : allowPublicUse && (value7 = <Trans id="FK_gUg" />);
  let value8 = state || value4.error;
  return state4 ? (
    <Stack mx="auto" fullWidth className="max-w-md">
      <TrustConnection
        maskedEmail={state4.maskedEmail}
        connectionType={state4.connectionType}
        connectionName={state4.connectionName}
        onVerified={handleVerified}
        onStartOver={() => {
          setState4(null);
          callback2();
        }}
      />
    </Stack>
  ) : _ ? (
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
          callback4();
          window.sessionStorage.removeItem(CONNECTION_TRUST_DESTINATION_KEY);
        }}
        onVerified={(event) => {
          callback4();
          let redirectPath =
            event?.redirectPath ||
            window.sessionStorage.getItem(CONNECTION_TRUST_DESTINATION_KEY);
          window.sessionStorage.removeItem(CONNECTION_TRUST_DESTINATION_KEY);
          if (redirectPath) {
            window.location.href = redirectPath;
            return;
          }
          callback5();
        }}
      />
    </Stack>
  ) : (
    <OrgLoginPanel
      b={flag4}
      hostConfig={hostConfig}
      eo={isMissing3}
      el={el}
      o={flag}
      r={state2}
      J={ref}
      m={flag2}
      c={text}
      u={setText}
      er={helper2}
      p={flag3}
      f={setFlag3}
      d={setFlag}
      n={state}
      Z={ref2}
      ec={value4}
      eg={value6}
      allowChangeEmail={allowChangeEmail}
      l={setState2}
      cancelQueuedSend={cancelQueuedSend}
      ep={helper3}
      D={isMissing}
      V={value2}
      K={value}
      ef={value5}
      refreshKey={refreshKey}
      y={state3}
      ei={helper}
      N={flag6}
      ev={value8}
      isQueued={isQueued}
      W={flag8}
      ej={value7}
      v={flag5}
      w={setFlag5}
      i={setState}
      j={setFlag4}
      ed={isMissing4}
    />
  );
}
