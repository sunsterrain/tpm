import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ThemedButtonApi as ThemedButtonApiImport } from "../ui/ThemedButton.jsx";
import { StyledTextInputApi as StyledTextInputApiImport } from "../ui/StyledTextInput.jsx";
import { WarningTriangleIconApi as WarningTriangleIconApiImport } from "../icons/WarningTriangleIcon.jsx";
import { AccountFormStylesApi as AccountFormStylesApiImport } from "../ui/AccountFormStyles.jsx";
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as SimplewebauthnBrowserPackage from "@simplewebauthn/browser";
const SimplewebauthnBrowserImport = SimplewebauthnBrowserPackage;
import * as SimplewebauthnBrowserPackage2 from "@simplewebauthn/browser";
const SimplewebauthnBrowserImport2 = {
  f: SimplewebauthnBrowserPackage2["browserSupportsWebAuthn"]
};
import * as SimplewebauthnBrowserPackage3 from "@simplewebauthn/browser";
const SimplewebauthnBrowserImport3 = {
  f: SimplewebauthnBrowserPackage3["startAuthentication"]
};
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let MfaVerificationFormSection1;
let MfaVerificationFormApi;
var ReactJsxRuntime = ReactJsxRuntimeImport;
var LinguiReact = LinguiReactImport;
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var React = ReactImport;
var ThemedButtonApi = ThemedButtonApiImport;
var StyledTextInputApi = StyledTextInputApiImport;
var WarningTriangleIconApi = WarningTriangleIconApiImport;
var AccountFormStylesApi = AccountFormStylesApiImport;
var LinguiCore = LinguiCoreImport;
SimplewebauthnBrowserImport;
var SimplewebauthnBrowser = SimplewebauthnBrowserImport2;
var SimplewebauthnBrowser2 = SimplewebauthnBrowserImport3;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let m = null;
import { handlePathBody } from "./MfaVerificationFormParts/handlePathBody.jsx";
function f(e) {
  return e.replace(/\D/g, "").slice(0, 6);
}
let p = /TypingMind|Electron/i;
let b = /; wv\)|FBAN|FBAV|Instagram|Line\//i;
function g(e) {
  return e?.name === "NotAllowedError" || e?.name === "AbortError" ? {
    error: "passkey_cancelled"
  } : e?.name === "InvalidStateError" ? {
    error: "passkey_already_registered"
  } : {
    error: "passkey_not_verified"
  };
}
async function j() {
  let e = await handlePathBody({
    path: "/passkey-options"
  });
  if (!e.ok) return {
    error: e.json
  };
  try {
    let t = await (0, SimplewebauthnBrowser2.f)({
      optionsJSON: e.json.options
    });
    return {
      proof: {
        method: "passkey",
        credential: t
      }
    };
  } catch (error) {
    return console.error(error), {
      error: g(error)
    };
  }
}
MfaVerificationFormSection1 = {
  I: "tm-org-mfa-status-changed",
  J: "TM_ORG_MFA_OPEN_SECURITY",
  V: 64,
  p: 2,
  h: function () {
    if (!(0, SimplewebauthnBrowser.f)()) return false;
    let e = window.navigator.userAgent || "";
    return !((0, ChatUtilitiesApi.ca)() || p.test(e) || b.test(e));
  },
  q: function () {
    let e = window.navigator.userAgent || "",
      t = [["Edge", /Edg\/|EdgiOS\//], ["Opera", /OPR\//], ["Firefox", /Firefox\/|FxiOS\//], ["Chrome", /Chrome\/|CriOS\//], ["Safari", /Safari\//]].find(([, t]) => t.test(e))?.[0],
      s = [["iPhone", /iPhone/], ["iPad", /iPad/], ["Android", /Android/], ["Mac", /Macintosh|Mac OS X/], ["Windows", /Windows/], ["ChromeOS", /CrOS/], ["Linux", /Linux/]].find(([, t]) => t.test(e))?.[0];
    return t && s ? LinguiCore.f._({
      id: "TvSdiT",
      values: {
        browser: t,
        system: s
      }
    }) : t || s || LinguiCore.f._({
      id: "FGSN4s"
    });
  },
  f: () => m,
  G: function ({
    json,
    method
  }) {
    switch (json?.error) {
      case "invalid_code":
        return "recovery_code" === method ? LinguiCore.f._({
          id: "82cEKV"
        }) : LinguiCore.f._({
          id: "Mm8NAu"
        });
      case "setup_expired":
        return LinguiCore.f._({
          id: "yHIFj7"
        });
      case "mfa_challenge_expired":
        return LinguiCore.f._({
          id: "eAAYfy"
        });
      case "rate_limited":
        {
          let t = Math.max(1, Math.ceil((json.retryAfterSeconds || 900) / 60));
          return 1 === t ? LinguiCore.f._({
            id: "_k24Ze"
          }) : LinguiCore.f._({
            id: "j28dae",
            values: {
              minutes: t
            }
          });
        }
      case "mfa_already_enabled":
        return LinguiCore.f._({
          id: "m73Kww"
        });
      case "code_required":
        return LinguiCore.f._({
          id: "Dce2in"
        });
      case "authenticator_code_required":
        return LinguiCore.f._({
          id: "sacXeJ"
        });
      case "authenticator_not_enabled":
        return LinguiCore.f._({
          id: "xEuWX1"
        });
      case "last_factor":
        return LinguiCore.f._({
          id: "pB6f13"
        });
      case "passkey_limit_reached":
        return LinguiCore.f._({
          id: "ZR-0ef"
        });
      case "passkey_unavailable_here":
        return LinguiCore.f._({
          id: "BOjwFg"
        });
      case "passkey_not_verified":
        return LinguiCore.f._({
          id: "jJKrv7"
        });
      case "passkey_already_registered":
        return LinguiCore.f._({
          id: "AwEveD"
        });
      case "passkey_not_found":
        return LinguiCore.f._({
          id: "juBu7K"
        });
      case "invalid_passkey_name":
        return LinguiCore.f._({
          id: "FLy73o"
        });
      case "passkey_cancelled":
        return LinguiCore.f._({
          id: "Nlk2T3"
        });
      case "mfa_not_enabled":
        return LinguiCore.f._({
          id: "e-wF4J"
        });
      case "network_error":
        return LinguiCore.f._({
          id: "I842-s"
        });
      default:
        return json?.userMessage || LinguiCore.f._({
          id: "UFv3pa"
        });
    }
  },
  i: function (e) {
    return [...new Set((e?.passkeys?.items || []).map(e => e.domain))];
  },
  Y: g,
  _: function (e) {
    return (e?.passkeys?.items || []).filter(e => e.usableHere);
  },
  C: function ({
    entryName,
    codes
  }) {
    return [LinguiCore.f._({
      id: "H0yPRM",
      values: {
        accountName: entryName || "TypingMind"
      }
    }), LinguiCore.f._({
      id: "Be4zXU"
    }), "", ...codes, ""].join("\n");
  },
  e: f,
  b: e => {
    m = e;
  },
  K: handlePathBody,
  L: j
}, MfaVerificationFormApi = {
  f: function ({
    submitLabel,
    submitTheme = "blue",
    onSubmit,
    onCancel,
    cancelLabel,
    error,
    errorAction,
    loading,
    allowRecoveryCode = true,
    allowAuthenticator = true,
    fullWidthSubmit = false,
    showHelp = true,
    onMethodChange,
    extraMethodAction,
    disabled = false,
    "data-element-id": C
  }) {
    let {
        _: O
      } = (0, LinguiReact.z)(),
      [S, _] = (0, React.useState)(allowAuthenticator ? "totp" : "recovery_code"),
      L = allowRecoveryCode && allowAuthenticator,
      [A, E] = (0, React.useState)(""),
      R = (0, React.useRef)(null),
      T = (0, React.useId)(),
      I = (0, React.useId)(),
      P = (0, React.useId)(),
      B = "recovery_code" === S,
      H = B ? A.trim().length > 0 : 6 === A.length;
    return (0, React.useEffect)(() => {
      R.current?.focus();
    }, [S]), (0, React.useEffect)(() => {
      error && (R.current?.focus(), R.current?.select());
    }, [error]), <form data-element-id={C} onSubmit={e => {
      e.preventDefault(), !H || loading || disabled || onSubmit({
        method: S,
        code: A.trim()
      });
    }} noValidate={true} className={"flex flex-col gap-2"}>
            {[<label htmlFor={T} className={AccountFormStylesApi.P}>
                {B ? <LinguiReact.O id={"K-6_le"} /> : <LinguiReact.O id={"6fd56r"} />}
              </label>, showHelp ? <div id={I} className={AccountFormStylesApi.k}>
                  {B ? <LinguiReact.O id={"qMF0D3"} /> : <LinguiReact.O id={"EoU6br"} />}
                </div> : null, <StyledTextInput data-element-id={"mfa-code-input"} ref={R} id={T} name={B ? "recovery-code" : "one-time-code"} inputMode={B ? "text" : "numeric"} autoComplete={B ? "off" : "one-time-code"} autoCapitalize={"off"} spellCheck={false} maxLength={B ? 40 : 6} placeholder={B ? "xxxx-xxxx-xxxx-xxxx" : "123456"} aria-describedby={[showHelp ? I : null, error ? P : null].filter(Boolean).join(" ") || void 0} aria-invalid={!!error || void 0} className={"bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full font-mono text-base tracking-widest"} value={A} readOnly={loading || disabled} onChange={e => E(B ? e.target.value : f(e.target.value))} />, L || extraMethodAction ? <div className={"flex flex-col items-start"}>
                  {[extraMethodAction, L ? <button type={"button"} data-element-id={"mfa-switch-method-button"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, extraMethodAction ? "py-1" : "-my-2.5 py-2.5")} onClick={() => {
          let e = B ? "totp" : "recovery_code";
          _(e), E(""), onMethodChange?.(e);
        }} disabled={loading || disabled}>
                        {B ? <LinguiReact.O id={"ThpfvJ"} /> : <LinguiReact.O id={"8wYUzl"} />}
                      </button> : null]}
                </div> : null, <div>
                {error ? <div id={P} role={"alert"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.w, "mt-2 flex items-start gap-2")}>
                    {[<WarningTriangleIcon className={"mt-0.5 h-4 w-4 shrink-0"} />, <div className={"min-w-0 flex-1"}>
                        {[<div>{error}</div>, errorAction ? <div className={"mt-2"}>{errorAction}</div> : null]}
                      </div>]}
                  </div> : null}
              </div>, <div className={(0, ChatUtilitiesApi.joinClassNames)("mt-2 flex gap-2", fullWidthSubmit ? "flex-col" : "flex-col-reverse sm:flex-row sm:justify-end")}>
                {[onCancel && !fullWidthSubmit ? <ThemedButton data-element-id={"mfa-cancel-button"} theme={"light-slate"} onClick={onCancel} disabled={loading}>
                      {cancelLabel || O({
            id: "dEgA5A"
          })}
                    </ThemedButton> : null, <ThemedButton data-element-id={"mfa-submit-button"} type={"submit"} theme={submitTheme} disabled={loading || disabled || !H} className={fullWidthSubmit ? "w-full !h-11" : ""}>
                    {[loading ? <LoadingSpinner /> : null, submitLabel]}
                  </ThemedButton>, onCancel && fullWidthSubmit ? <ThemedButton data-element-id={"mfa-cancel-button"} theme={"transparent"} className={"w-full !h-11"} onClick={onCancel} disabled={loading}>
                      {cancelLabel || O({
            id: "dEgA5A"
          })}
                    </ThemedButton> : null]}
              </div>]}
          </form>;
  }
};
export { MfaVerificationFormApi, MfaVerificationFormSection1 };
