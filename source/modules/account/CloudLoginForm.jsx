import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as ReactHotToastPackage from "react-hot-toast";
const ReactHotToastImport = {
  K: ReactHotToastPackage["Toaster"],
  c: ReactHotToastPackage["toast"],
  U: ReactHotToastPackage["toast"]
};
import * as SimplewebauthnBrowserPackage from "@simplewebauthn/browser";
const SimplewebauthnBrowserImport = SimplewebauthnBrowserPackage;
import * as SimplewebauthnBrowserPackage2 from "@simplewebauthn/browser";
const SimplewebauthnBrowserImport2 = {
  f: SimplewebauthnBrowserPackage2["startAuthentication"]
};
import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import { AccountLocaleAndAuthIconsApi as AccountLocaleAndAuthIconsApiImport } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { MountEffectHookApi as MountEffectHookApiImport } from "../ui/MountEffectHook.jsx";
import { AccountLocaleAndAuthIconsSection2 as AccountLocaleAndAuthIconsSection2Import } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { AccountLocaleAndAuthIconsSection1 as AccountLocaleAndAuthIconsSection1Import } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { CloudTokenHookApi as CloudTokenHookApiImport } from "./CloudTokenHook.jsx";
import { ApiErrorTranslationsApi as ApiErrorTranslationsApiImport } from "../i18n/ApiErrorTranslations.jsx";
import * as ReactDomPackage from "react-dom";
const ReactDomImport = ReactDomPackage;
import { LocalizationSection1 as LocalizationSection1Import } from "../Localization.jsx";
let CloudLoginFormSection2;
let CloudLoginFormSection1;
let CloudLoginFormApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var ReactHotToast = ReactHotToastImport;
SimplewebauthnBrowserImport;
var SimplewebauthnBrowser = SimplewebauthnBrowserImport2;
var SentryBrowser = SentryBrowserImport;
var LinguiReact = LinguiReactImport;
var LinguiCore = LinguiCoreImport;
var React = ReactImport;
var JsCookie = JsCookieImport;
var AccountLocaleAndAuthIconsApi = AccountLocaleAndAuthIconsApiImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var MountEffectHookApi = MountEffectHookApiImport;
var AccountLocaleAndAuthIconsSection2 = AccountLocaleAndAuthIconsSection2Import;
var AccountLocaleAndAuthIconsSection1 = AccountLocaleAndAuthIconsSection1Import;
var ThemedButtonApi = ThemedButtonApiImport;
var CloudTokenHookApi = CloudTokenHookApiImport;
var ApiErrorTranslationsApi = ApiErrorTranslationsApiImport;
var ReactDom = ReactDomImport;
import { CloudLoginCaptchaView } from "./CloudLoginFormParts/CloudLoginCaptchaView.jsx";
CloudLoginFormSection2 = {
  f: CloudLoginCaptchaView
};
let y = "request";
let v = "tokenChanged";
import { handleIsQueuedIsReady } from "./CloudLoginFormParts/handleIsQueuedIsReady.jsx";
import { handleIsReadyIsBusy } from "./CloudLoginFormParts/handleIsReadyIsBusy.jsx";
CloudLoginFormSection1 = {
  f: handleIsReadyIsBusy
};
var LocalizationSection1 = LocalizationSection1Import;
let O = {
  id: "fWsBTs"
};
CloudLoginFormApi = {
  f: function ({
    onLoggedIn,
    defaultEmail,
    allowChangeEmail = true,
    showPasskeyOption = true,
    customLabel
  }) {
    let {
        i18n
      } = (0, LinguiReact.z)(),
      {
        notifyTokenChanged
      } = (0, CloudTokenHookApi.f)(),
      [_, L] = (0, React.useState)(null),
      [T, $] = (0, React.useState)(defaultEmail),
      [E, M] = (0, React.useState)(false),
      [D, R] = (0, React.useState)(""),
      [z, A] = (0, React.useState)(false),
      [P, B] = (0, React.useState)(false),
      [Q, U] = (0, React.useState)("email"),
      [F, J] = (0, React.useState)(false),
      W = (0, React.useRef)(false),
      [I, q] = (0, React.useState)(""),
      [H, V] = (0, React.useState)(false),
      [refreshKey, setRefreshKey] = (0, React.useState)(0),
      [Y, Z] = (0, React.useState)(false),
      G = (0, React.useCallback)(() => V(true), []),
      ee = (0, React.useCallback)(e => {
        q(e), e && Z(false);
      }, []),
      et = H || !!I,
      es = () => {
        Z(false), setRefreshKey(e => e + 1);
      },
      inputRef = (0, React.useRef)(null),
      inputRef2 = (0, React.useRef)(null),
      ei = () => {
        W.current && (W.current = false, notifyTokenChanged?.(), onLoggedIn?.());
      },
      ea = (0, React.useEffectEvent)(() => {
        ei();
      });
    (0, React.useEffect)(() => () => {
      ea();
    }, []), (0, React.useEffect)(() => {
      $(defaultEmail);
    }, [defaultEmail]), (0, MountEffectHook)(() => {
      $(defaultEmail), M(false), R(""), L(null), setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    });
    let el = async () => {
        if (et && T) {
          try {
            U("email"), A(true), L("");
            let e = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                email: T,
                useAltLogin: P,
                cfToken: I
              })
            });
            if (e.status >= 400) {
              let t = await e.json();
              L((0, ApiErrorTranslationsApi.f)({
                i18n,
                message: t.userMessage
              }) || i18n._(O)), es(), A(false);
              return;
            }
            if (!e.ok) {
              L(i18n._(O)), es(), A(false);
              return;
            }
            M(true), q(""), setTimeout(() => {
              inputRef2.current.focus();
            }, 100);
          } catch (error) {
            console.error(error), L(i18n._(O));
          }
          es(), A(false);
        }
      },
      ed = (0, React.useRef)(""),
      {
        isQueued,
        requestSend,
        cancelQueuedSend
      } = handleIsReadyIsBusy({
        isReady: et,
        isBusy: z || Y,
        send: () => {
          T === ed.current && el();
        }
      }),
      em = () => {
        ed.current = T, requestSend();
      },
      ex = (0, React.useCallback)(() => {
        Z(true), cancelQueuedSend();
      }, [cancelQueuedSend]),
      ef = async () => {
        try {
          A(true), L("");
          let e = (0, LocalizationSection1.K)(),
            t = Object.keys(e).length > 0,
            s = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                email: T,
                code: D,
                ...(t ? {
                  attribution: e
                } : {})
              })
            });
          if (s.status >= 400) {
            let e = await s.json();
            L((0, ApiErrorTranslationsApi.f)({
              i18n,
              message: e.userMessage
            }) || i18n._(O)), A(false);
            return;
          }
          if (!s.ok) {
            L(i18n._(O)), A(false);
            return;
          }
          let n = await s.json();
          if (JsCookie.f.set("typingmindcloud_token", n.token, {
            expires: 180,
            sameSite: "lax",
            secure: true
          }), await (0, AccountLocaleAndAuthIconsApi.n)(n.locale), W.current = true, n.suggestPasskey) {
            J(true), A(false);
            return;
          }
          ei();
        } catch (error) {
          console.error(error), L(i18n._(O));
        }
        A(false);
      },
      eh = async () => {
        try {
          let t;
          U("passkey"), A(true);
          let i = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/cloud/account/passkeys/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
            }
          });
          if (!i.ok) {
            ReactHotToast.c.error(LinguiCore.f._({
              id: "ayDRyv"
            })), A(false);
            return;
          }
          let l = await i.json();
          try {
            t = await (0, SimplewebauthnBrowser.f)({
              optionsJSON: l
            });
          } catch (error) {
            console.error("passkey login failed", error.name), A(false), "InvalidStateError" === error.name ? ReactHotToast.c.error(LinguiCore.f._({
              id: "EhM3Oo"
            })) : "NotAllowedError" === error.name || (ReactHotToast.c.error(LinguiCore.f._({
              id: "ajVxC-"
            })), SentryBrowser.y(error));
            return;
          }
          let c = await fetch((0, ChatUtilitiesApi.resolveApiOrigin)() + "/api/cloud/account/passkeys/verify-login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + JsCookie.f.get("typingmindcloud_token")
              },
              body: JSON.stringify({
                credential: t,
                challenge: l.challenge
              })
            }),
            m = await c.json();
          if (!c.ok) {
            ReactHotToast.c.error((0, ApiErrorTranslationsApi.f)({
              i18n,
              message: m.userMessage
            }) || LinguiCore.f._({
              id: "ajVxC-"
            })), A(false);
            return;
          }
          JsCookie.f.set("typingmindcloud_token", m.token, {
            expires: 180,
            sameSite: "lax",
            secure: true
          }), await (0, AccountLocaleAndAuthIconsApi.n)(m.locale), onLoggedIn?.();
        } catch (error) {
          ReactHotToast.c.error(LinguiCore.f._({
            id: "ajVxC-"
          })), A(false), SentryBrowser.y(error);
        }
      },
      ep = async () => {
        try {
          A(true), await (0, ChatUtilitiesApi.hq)(), A(false), ReactHotToast.c.success(LinguiCore.f._({
            id: "6S1Z-G"
          })), ei();
        } catch (error) {
          console.log("error", error), ReactHotToast.c.error((0, ApiErrorTranslationsApi.f)({
            i18n,
            message: error.message
          }) || LinguiCore.f._({
            id: "a5ufwY"
          })), A(false);
        }
      };
    return <div>
        {F ? <div>
            {[<div className={"text-xl font-semibold text-center my-4"}>
                {<LinguiReact.O id={"zCP5Au"} />}
              </div>, <div className={"my-4"}>
                {<AccountLocaleAndAuthIconsSection1.f className={"w-16 h-16 mx-auto text-green-600"} />}
              </div>, <div className={"my-4 text-center text-gray-600 dark:text-gray-300"}>
                {<LinguiReact.O id={"xSdr2m"} />}
              </div>, <div className={"text-center flex items-center justify-center gap-2"}>
                {[<ThemedButton data-element-id={"login-add-passkey-button"} onClick={ep} disabled={z}>
                    {[<AccountLocaleAndAuthIconsSection1.f />, <span>{<LinguiReact.O id={"Dhgw41"} />}</span>]}
                  </ThemedButton>, <ThemedButton data-element-id={"login-skip-passkey-button"} onClick={ei} theme={"transparent"} disabled={z}>
                    {<LinguiReact.O id={"Dd7YLj"} />}
                  </ThemedButton>]}
              </div>]}
          </div> : E ? <div>
            {[<div className={"my-4"}>
                {[<div>{<LinguiReact.O id={"oVltH4"} />}</div>, <div className={"font-semibold text-lg p-2 text-center bg-gray-100 my-2 rounded-md dark:bg-gray-700"}>
                    {T}
                  </div>, <div className={"my-1 font-semibold"}>
                    {<LinguiReact.O id={"B9mcRt"} />}
                  </div>, <input data-element-id={"login-code-input"} ref={inputRef2} type={"text"} disabled={z} placeholder={"XXXXXXXX"} className={"w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700 text-xl text-center"} value={D} onChange={e => R(e.target.value)} onKeyDown={e => {
            "Enter" === e.key && (e.preventDefault(), ef());
          }} />]}
              </div>, P ? null : <div className={"text-xs"}>
                  {<LinguiReact.O id={"4-9ATe"} components={{
            0: <button data-element-id={"login-alternative-method-button"} className={"text-blue-500 font-medium hover:underline"} onClick={() => {
              B(true), M(false);
            }} />
          }} />}
                </div>, _ && <div className={"text-center text-red-500 text-sm font-semibold my-2"}>
                  {_}
                </div>, <div className={"my-4 flex items-center justify-center gap-2"}>
                {[<button data-element-id={"login-verify-code-button"} onClick={ef} disabled={z || !D} className={"flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"}>
                    {[z ? <LoadingSpinner /> : null, <LinguiReact.O id={"hQRttt"} />]}
                  </button>, <button data-element-id={"login-cancel-code-button"} onClick={() => M(false)} disabled={z} className={"flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-black focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2 disabled:text-white dark:text-white"}>
                    {<LinguiReact.O id={"dEgA5A"} />}
                  </button>]}
              </div>]}
          </div> : <div>
            {[<div className={(0, ChatUtilitiesApi.joinClassNames)("my-4", "transition-opacity", z && "passkey" === Q ? "opacity-0 pointer-events-none" : "")}>
                {[P ? <div className={"text-orange-500 text-sm font-semibold my-2"}>
                      {<LinguiReact.O id={"UQfGo_"} />}
                    </div> : null, <div className={"my-1 font-semibold"}>
                    {customLabel || <span>{<LinguiReact.O id={"vUqMKV"} />}</span>}
                  </div>, <input data-element-id={"login-email-input"} ref={inputRef} type={"email"} disabled={z || !allowChangeEmail} placeholder={"example@gmail.com"} className={"w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 disabled:text-gray-500 dark:border-zinc-500"} value={T} onChange={e => {
            $(e.target.value), cancelQueuedSend();
          }} onKeyDown={e => {
            "Enter" === e.key && T && (e.preventDefault(), em());
          }} />, allowChangeEmail ? <div className={"text-xs text-gray-500 mt-1"}>
                      {<LinguiReact.O id={"sJ6OIn"} />}
                    </div> : null, <div className={"mt-2"}>
                    {<CloudLoginCaptchaView onVerify={ee} onOff={G} onError={ex} refreshKey={refreshKey} />}
                  </div>, _ && <div className={"text-center text-red-500 text-sm font-semibold my-2"}>
                      {_}
                    </div>, z && "passkey" === Q ? null : <div className={"my-4 flex items-center justify-center gap-2"}>
                      {<button data-element-id={"login-send-email-button"} onClick={em} disabled={z || isQueued || Y || !T} className={"flex w-full items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"}>
                          {[z || isQueued ? <LoadingSpinner /> : <AccountLocaleAndAuthIconsSection2.f />, isQueued ? <LinguiReact.O id={"QOq-NN"} /> : <LinguiReact.O id={"7xHXyX"} />]}
                        </button>}
                    </div>]}
              </div>, showPasskeyOption ? <div className={(0, ChatUtilitiesApi.joinClassNames)("transition-opacity", z && "email" === Q ? "opacity-0 pointer-events-none" : "")}>
                  {[<hr className={"my-4"} />, <div className={"my-4 flex items-center justify-center gap-2"}>
                      {<button data-element-id={"login-passkey-button"} onClick={() => {
              cancelQueuedSend(), eh();
            }} disabled={z} className={"flex w-full items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"}>
                          {[z ? <LoadingSpinner /> : <AccountLocaleAndAuthIconsSection1.f />, <LinguiReact.O id={"91gK4_"} />]}
                        </button>}
                    </div>]}
                </div> : null]}
          </div>}
      </div>;
  }
};
export { CloudLoginFormApi, CloudLoginFormSection1, CloudLoginFormSection2 };
export { LinguiReact, ChatUtilitiesApi, y, v };
