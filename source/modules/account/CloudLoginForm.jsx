import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { toast } from "react-hot-toast";
import * as SimplewebauthnBrowserImport from "@simplewebauthn/browser";
import { startAuthentication } from "@simplewebauthn/browser";
import { captureException } from "@sentry/browser";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import JsCookieJsCookie from "js-cookie";
import { changeLocale } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import {
  resolveApiOrigin,
  registerPasskey,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { AccountLocaleAndAuthIcons } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { KeyVerticalIcon } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { CloudTokenHook } from "./CloudTokenHook.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import "react-dom";
import { getAttributionParams } from "../Localization.jsx";
SimplewebauthnBrowserImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { CloudLoginCaptchaView } from "./CloudLoginFormParts/CloudLoginCaptchaView.jsx";
let LOGIN_EVENT_REQUEST = "request";
let LOGIN_EVENT_TOKEN_CHANGED = "tokenChanged";
import "./CloudLoginFormParts/handleIsQueuedIsReady.jsx";
import { handleIsReadyIsBusy } from "./CloudLoginFormParts/handleIsReadyIsBusy.jsx";
let O = {
  id: "fWsBTs",
};
function CloudLoginForm({
  onLoggedIn,
  defaultEmail,
  allowChangeEmail = true,
  showPasskeyOption = true,
  customLabel,
}) {
  let { i18n } = useLingui(),
    { notifyTokenChanged } = CloudTokenHook(),
    [_, L] = React.useState(null),
    [T, $] = React.useState(defaultEmail),
    [E, M] = React.useState(false),
    [D, R] = React.useState(""),
    [z, A] = React.useState(false),
    [P, B] = React.useState(false),
    [Q, U] = React.useState("email"),
    [F, J] = React.useState(false),
    W = React.useRef(false),
    [I, q] = React.useState(""),
    [H, V] = React.useState(false),
    [refreshKey, setRefreshKey] = React.useState(0),
    [Y, Z] = React.useState(false),
    G = React.useCallback(() => V(true), []),
    ee = React.useCallback((e) => {
      q(e);
      e && Z(false);
    }, []),
    et = H || !!I,
    es = () => {
      Z(false);
      setRefreshKey((e) => e + 1);
    },
    inputRef = React.useRef(null),
    inputRef2 = React.useRef(null),
    ei = () => {
      if (W.current) {
        W.current = false;
        notifyTokenChanged?.();
        onLoggedIn?.();
      }
    },
    ea = React.useEffectEvent(() => {
      ei();
    });
  React.useEffect(
    () => () => {
      ea();
    },
    [],
  );
  React.useEffect(() => {
    $(defaultEmail);
  }, [defaultEmail]);
  MountEffectHook(() => {
    $(defaultEmail);
    M(false);
    R("");
    L(null);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
  });
  let el = async () => {
      if (et && T) {
        try {
          U("email");
          A(true);
          L("");
          let e = await fetch(resolveApiOrigin() + "/api/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: T,
              useAltLogin: P,
              cfToken: I,
            }),
          });
          if (e.status >= 400) {
            let t = await e.json();
            L(
              handleI18nMessage({
                i18n,
                message: t.userMessage,
              }) || i18n._(O),
            );
            es();
            A(false);
            return;
          }
          if (!e.ok) {
            L(i18n._(O));
            es();
            A(false);
            return;
          }
          M(true);
          q("");
          setTimeout(() => {
            inputRef2.current.focus();
          }, 100);
        } catch (error) {
          console.error(error);
          L(i18n._(O));
        }
        es();
        A(false);
      }
    },
    ed = React.useRef(""),
    { isQueued, requestSend, cancelQueuedSend } = handleIsReadyIsBusy({
      isReady: et,
      isBusy: z || Y,
      send: () => {
        T === ed.current && el();
      },
    }),
    em = () => {
      ed.current = T;
      requestSend();
    },
    ex = React.useCallback(() => {
      Z(true);
      cancelQueuedSend();
    }, [cancelQueuedSend]),
    ef = async () => {
      try {
        A(true);
        L("");
        let e = getAttributionParams(),
          t = Object.keys(e).length > 0,
          s = await fetch(resolveApiOrigin() + "/api/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: T,
              code: D,
              ...(t
                ? {
                    attribution: e,
                  }
                : {}),
            }),
          });
        if (s.status >= 400) {
          let e = await s.json();
          L(
            handleI18nMessage({
              i18n,
              message: e.userMessage,
            }) || i18n._(O),
          );
          A(false);
          return;
        }
        if (!s.ok) {
          L(i18n._(O));
          A(false);
          return;
        }
        let n = await s.json();
        JsCookieJsCookie.set("typingmindcloud_token", n.token, {
          expires: 180,
          sameSite: "lax",
          secure: true,
        });
        await changeLocale(n.locale);
        W.current = true;
        if (n.suggestPasskey) {
          J(true);
          A(false);
          return;
        }
        ei();
      } catch (error) {
        console.error(error);
        L(i18n._(O));
      }
      A(false);
    },
    eh = async () => {
      try {
        let t;
        U("passkey");
        A(true);
        let i = await fetch(
          resolveApiOrigin() + "/api/cloud/account/passkeys/login",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
          },
        );
        if (!i.ok) {
          toast.error(
            CoreI18n._({
              id: "ayDRyv",
            }),
          );
          A(false);
          return;
        }
        let l = await i.json();
        try {
          t = await startAuthentication({
            optionsJSON: l,
          });
        } catch (error) {
          console.error("passkey login failed", error.name);
          A(false);
          if ("InvalidStateError" === error.name)
            toast.error(
              CoreI18n._({
                id: "EhM3Oo",
              }),
            );
          else if (!("NotAllowedError" === error.name)) {
            toast.error(
              CoreI18n._({
                id: "ajVxC-",
              }),
            );
            captureException(error);
          }
          return;
        }
        let c = await fetch(
            resolveApiOrigin() + "/api/cloud/account/passkeys/verify-login",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
              },
              body: JSON.stringify({
                credential: t,
                challenge: l.challenge,
              }),
            },
          ),
          m = await c.json();
        if (!c.ok) {
          toast.error(
            handleI18nMessage({
              i18n,
              message: m.userMessage,
            }) ||
              CoreI18n._({
                id: "ajVxC-",
              }),
          );
          A(false);
          return;
        }
        JsCookieJsCookie.set("typingmindcloud_token", m.token, {
          expires: 180,
          sameSite: "lax",
          secure: true,
        });
        await changeLocale(m.locale);
        onLoggedIn?.();
      } catch (error) {
        toast.error(
          CoreI18n._({
            id: "ajVxC-",
          }),
        );
        A(false);
        captureException(error);
      }
    },
    ep = async () => {
      try {
        A(true);
        await registerPasskey();
        A(false);
        toast.success(
          CoreI18n._({
            id: "6S1Z-G",
          }),
        );
        ei();
      } catch (error) {
        console.log("error", error);
        toast.error(
          handleI18nMessage({
            i18n,
            message: error.message,
          }) ||
            CoreI18n._({
              id: "a5ufwY",
            }),
        );
        A(false);
      }
    };
  return (
    <div>
      {F ? (
        <div>
          <div className="text-xl font-semibold text-center my-4">
            <Trans id="zCP5Au" />
          </div>
          <div className="my-4">
            <KeyVerticalIcon className="w-16 h-16 mx-auto text-green-600" />
          </div>
          <div className="my-4 text-center text-gray-600 dark:text-gray-300">
            <Trans id="xSdr2m" />
          </div>
          <div className="text-center flex items-center justify-center gap-2">
            <ThemedButton
              data-element-id="login-add-passkey-button"
              onClick={ep}
              disabled={z}
            >
              <KeyVerticalIcon />
              <span>
                <Trans id="Dhgw41" />
              </span>
            </ThemedButton>
            <ThemedButton
              data-element-id="login-skip-passkey-button"
              onClick={ei}
              theme="transparent"
              disabled={z}
            >
              <Trans id="Dd7YLj" />
            </ThemedButton>
          </div>
        </div>
      ) : E ? (
        <div>
          <div className="my-4">
            <div>
              <Trans id="oVltH4" />
            </div>
            <div className="font-semibold text-lg p-2 text-center bg-gray-100 my-2 rounded-md dark:bg-gray-700">
              {T}
            </div>
            <div className="my-1 font-semibold">
              <Trans id="B9mcRt" />
            </div>
            <input
              data-element-id="login-code-input"
              ref={inputRef2}
              type="text"
              disabled={z}
              placeholder="XXXXXXXX"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700 text-xl text-center"
              value={D}
              onChange={(e) => R(e.target.value)}
              onKeyDown={(e) => {
                if ("Enter" === e.key) {
                  e.preventDefault();
                  ef();
                }
              }}
            />
          </div>
          {P ? null : (
            <div className="text-xs">
              <Trans
                id="4-9ATe"
                components={{
                  0: (
                    <button
                      data-element-id="login-alternative-method-button"
                      className="text-blue-500 font-medium hover:underline"
                      onClick={() => {
                        B(true);
                        M(false);
                      }}
                    />
                  ),
                }}
              />
            </div>
          )}
          {_ && (
            <div className="text-center text-red-500 text-sm font-semibold my-2">
              {_}
            </div>
          )}
          <div className="my-4 flex items-center justify-center gap-2">
            <button
              data-element-id="login-verify-code-button"
              onClick={ef}
              disabled={z || !D}
              className="flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"
            >
              {z ? <LoadingSpinner /> : null}
              <Trans id="hQRttt" />
            </button>
            <button
              data-element-id="login-cancel-code-button"
              onClick={() => M(false)}
              disabled={z}
              className="flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-black focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2 disabled:text-white dark:text-white"
            >
              <Trans id="dEgA5A" />
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div
            className={joinClassNames(
              "my-4",
              "transition-opacity",
              z && "passkey" === Q ? "opacity-0 pointer-events-none" : "",
            )}
          >
            {P ? (
              <div className="text-orange-500 text-sm font-semibold my-2">
                <Trans id="UQfGo_" />
              </div>
            ) : null}
            <div className="my-1 font-semibold">
              {customLabel || (
                <span>
                  <Trans id="vUqMKV" />
                </span>
              )}
            </div>
            <input
              data-element-id="login-email-input"
              ref={inputRef}
              type="email"
              disabled={z || !allowChangeEmail}
              placeholder="example@gmail.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 disabled:text-gray-500 dark:border-zinc-500"
              value={T}
              onChange={(e) => {
                $(e.target.value);
                cancelQueuedSend();
              }}
              onKeyDown={(e) => {
                if ("Enter" === e.key && T) {
                  e.preventDefault();
                  em();
                }
              }}
            />
            {allowChangeEmail ? (
              <div className="text-xs text-gray-500 mt-1">
                <Trans id="sJ6OIn" />
              </div>
            ) : null}
            <div className="mt-2">
              <CloudLoginCaptchaView
                onVerify={ee}
                onOff={G}
                onError={ex}
                refreshKey={refreshKey}
              />
            </div>
            {_ && (
              <div className="text-center text-red-500 text-sm font-semibold my-2">
                {_}
              </div>
            )}
            {z && "passkey" === Q ? null : (
              <div className="my-4 flex items-center justify-center gap-2">
                <button
                  data-element-id="login-send-email-button"
                  onClick={em}
                  disabled={z || isQueued || Y || !T}
                  className="flex w-full items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"
                >
                  {z || isQueued ? (
                    <LoadingSpinner />
                  ) : (
                    <AccountLocaleAndAuthIcons />
                  )}
                  {isQueued ? <Trans id="QOq-NN" /> : <Trans id="7xHXyX" />}
                </button>
              </div>
            )}
          </div>
          {showPasskeyOption ? (
            <div
              className={joinClassNames(
                "transition-opacity",
                z && "email" === Q ? "opacity-0 pointer-events-none" : "",
              )}
            >
              <hr className="my-4" />
              <div className="my-4 flex items-center justify-center gap-2">
                <button
                  data-element-id="login-passkey-button"
                  onClick={() => {
                    cancelQueuedSend();
                    eh();
                  }}
                  disabled={z}
                  className="flex w-full items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"
                >
                  {z ? <LoadingSpinner /> : <KeyVerticalIcon />}
                  <Trans id="91gK4_" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
export { ChatUtilitiesApi, LOGIN_EVENT_REQUEST, LOGIN_EVENT_TOKEN_CHANGED };
export { CloudLoginCaptchaView };
export { handleIsReadyIsBusy };
export { CloudLoginForm };
