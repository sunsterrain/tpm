import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import {
  FIELD_LABEL_CLASS,
  MUTED_TEXT_CLASS,
  LINK_BUTTON_CLASS,
  ERROR_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { i18n } from "@lingui/core";
import * as SimplewebauthnBrowserImport from "@simplewebauthn/browser";
import {
  browserSupportsWebAuthn,
  startAuthentication,
} from "@simplewebauthn/browser";
import { isInIframe, joinClassNames } from "../ChatUtilities.jsx";
SimplewebauthnBrowserImport;
let m = null;
import { handlePathBody } from "./MfaVerificationFormParts/handlePathBody.jsx";
function f(e) {
  return e.replace(/\D/g, "").slice(0, 6);
}
let p = /TypingMind|Electron/i;
let b = /; wv\)|FBAN|FBAV|Instagram|Line\//i;
function getPasskeyErrorCode(e) {
  return e?.name === "NotAllowedError" || e?.name === "AbortError"
    ? {
        error: "passkey_cancelled",
      }
    : e?.name === "InvalidStateError"
      ? {
          error: "passkey_already_registered",
        }
      : {
          error: "passkey_not_verified",
        };
}
async function authenticateWithPasskey() {
  let e = await handlePathBody({
    path: "/passkey-options",
  });
  if (!e.ok)
    return {
      error: e.json,
    };
  try {
    let t = await startAuthentication({
      optionsJSON: e.json.options,
    });
    return {
      proof: {
        method: "passkey",
        credential: t,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      error: getPasskeyErrorCode(error),
    };
  }
}
const MFA_STATUS_CHANGED_EVENT = "tm-org-mfa-status-changed";
const MFA_OPEN_SECURITY_SESSION_KEY = "TM_ORG_MFA_OPEN_SECURITY";
const PASSKEY_NAME_MAX_LENGTH = 64;
const LOW_RECOVERY_CODES_THRESHOLD = 2;
function isPasskeySupported() {
  if (!browserSupportsWebAuthn()) return false;
  let e = window.navigator.userAgent || "";
  return !(isInIframe() || p.test(e) || b.test(e));
}
function detectBrowserName() {
  let e = window.navigator.userAgent || "",
    t = [
      ["Edge", /Edg\/|EdgiOS\//],
      ["Opera", /OPR\//],
      ["Firefox", /Firefox\/|FxiOS\//],
      ["Chrome", /Chrome\/|CriOS\//],
      ["Safari", /Safari\//],
    ].find(([, t]) => t.test(e))?.[0],
    s = [
      ["iPhone", /iPhone/],
      ["iPad", /iPad/],
      ["Android", /Android/],
      ["Mac", /Macintosh|Mac OS X/],
      ["Windows", /Windows/],
      ["ChromeOS", /CrOS/],
      ["Linux", /Linux/],
    ].find(([, t]) => t.test(e))?.[0];
  return t && s
    ? i18n._({
        id: "TvSdiT",
        values: {
          browser: t,
          system: s,
        },
      })
    : t ||
        s ||
        i18n._({
          id: "FGSN4s",
        });
}
const MfaVerificationForm = () => m;
function getMfaErrorMessage({ json, method }) {
  switch (json?.error) {
    case "invalid_code":
      return "recovery_code" === method
        ? i18n._({
            id: "82cEKV",
          })
        : i18n._({
            id: "Mm8NAu",
          });
    case "setup_expired":
      return i18n._({
        id: "yHIFj7",
      });
    case "mfa_challenge_expired":
      return i18n._({
        id: "eAAYfy",
      });
    case "rate_limited": {
      let t = Math.max(1, Math.ceil((json.retryAfterSeconds || 900) / 60));
      return 1 === t
        ? i18n._({
            id: "_k24Ze",
          })
        : i18n._({
            id: "j28dae",
            values: {
              minutes: t,
            },
          });
    }
    case "mfa_already_enabled":
      return i18n._({
        id: "m73Kww",
      });
    case "code_required":
      return i18n._({
        id: "Dce2in",
      });
    case "authenticator_code_required":
      return i18n._({
        id: "sacXeJ",
      });
    case "authenticator_not_enabled":
      return i18n._({
        id: "xEuWX1",
      });
    case "last_factor":
      return i18n._({
        id: "pB6f13",
      });
    case "passkey_limit_reached":
      return i18n._({
        id: "ZR-0ef",
      });
    case "passkey_unavailable_here":
      return i18n._({
        id: "BOjwFg",
      });
    case "passkey_not_verified":
      return i18n._({
        id: "jJKrv7",
      });
    case "passkey_already_registered":
      return i18n._({
        id: "AwEveD",
      });
    case "passkey_not_found":
      return i18n._({
        id: "juBu7K",
      });
    case "invalid_passkey_name":
      return i18n._({
        id: "FLy73o",
      });
    case "passkey_cancelled":
      return i18n._({
        id: "Nlk2T3",
      });
    case "mfa_not_enabled":
      return i18n._({
        id: "e-wF4J",
      });
    case "network_error":
      return i18n._({
        id: "I842-s",
      });
    default:
      return (
        json?.userMessage ||
        i18n._({
          id: "UFv3pa",
        })
      );
  }
}
function getPasskeyDomains(e) {
  return [...new Set((e?.passkeys?.items || []).map((e) => e.domain))];
}
function MfaVerificationForm__(e) {
  return (e?.passkeys?.items || []).filter((e) => e.usableHere);
}
function formatRecoveryCodesText({ entryName, codes }) {
  return [
    i18n._({
      id: "H0yPRM",
      values: {
        accountName: entryName || "TypingMind",
      },
    }),
    i18n._({
      id: "Be4zXU",
    }),
    "",
    ...codes,
    "",
  ].join("\n");
}
const setMfaVerificationState = (e) => {
  m = e;
};
function MfaCodeForm({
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
  "data-element-id": C,
}) {
  let { _: O } = useLingui(),
    [S, _] = React.useState(allowAuthenticator ? "totp" : "recovery_code"),
    L = allowRecoveryCode && allowAuthenticator,
    [A, E] = React.useState(""),
    R = React.useRef(null),
    T = React.useId(),
    I = React.useId(),
    P = React.useId(),
    B = "recovery_code" === S,
    H = B ? A.trim().length > 0 : 6 === A.length;
  React.useEffect(() => {
    R.current?.focus();
  }, [S]);
  React.useEffect(() => {
    if (error) {
      R.current?.focus();
      R.current?.select();
    }
  }, [error]);
  return (
    <form
      data-element-id={C}
      onSubmit={(e) => {
        e.preventDefault();
        !H ||
          loading ||
          disabled ||
          onSubmit({
            method: S,
            code: A.trim(),
          });
      }}
      noValidate={true}
      className="flex flex-col gap-2"
    >
      <label htmlFor={T} className={FIELD_LABEL_CLASS}>
        {B ? <Trans id="K-6_le" /> : <Trans id="6fd56r" />}
      </label>
      {showHelp ? (
        <div id={I} className={MUTED_TEXT_CLASS}>
          {B ? <Trans id="qMF0D3" /> : <Trans id="EoU6br" />}
        </div>
      ) : null}
      <StyledTextInput
        data-element-id="mfa-code-input"
        ref={R}
        id={T}
        name={B ? "recovery-code" : "one-time-code"}
        inputMode={B ? "text" : "numeric"}
        autoComplete={B ? "off" : "one-time-code"}
        autoCapitalize="off"
        spellCheck={false}
        maxLength={B ? 40 : 6}
        placeholder={B ? "xxxx-xxxx-xxxx-xxxx" : "123456"}
        aria-describedby={
          [showHelp ? I : null, error ? P : null].filter(Boolean).join(" ") ||
          void 0
        }
        aria-invalid={!!error || void 0}
        className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full font-mono text-base tracking-widest"
        value={A}
        readOnly={loading || disabled}
        onChange={(e) => E(B ? e.target.value : f(e.target.value))}
      />
      {L || extraMethodAction ? (
        <div className="flex flex-col items-start">
          {extraMethodAction}
          {L ? (
            <button
              type="button"
              data-element-id="mfa-switch-method-button"
              className={joinClassNames(
                LINK_BUTTON_CLASS,
                extraMethodAction ? "py-1" : "-my-2.5 py-2.5",
              )}
              onClick={() => {
                let e = B ? "totp" : "recovery_code";
                _(e);
                E("");
                onMethodChange?.(e);
              }}
              disabled={loading || disabled}
            >
              {B ? <Trans id="ThpfvJ" /> : <Trans id="8wYUzl" />}
            </button>
          ) : null}
        </div>
      ) : null}
      <div>
        {error ? (
          <div
            id={P}
            role="alert"
            className={joinClassNames(
              ERROR_NOTICE_CLASS,
              "mt-2 flex items-start gap-2",
            )}
          >
            <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="min-w-0 flex-1">
              <div>{error}</div>
              {errorAction ? <div className="mt-2">{errorAction}</div> : null}
            </div>
          </div>
        ) : null}
      </div>
      <div
        className={joinClassNames(
          "mt-2 flex gap-2",
          fullWidthSubmit
            ? "flex-col"
            : "flex-col-reverse sm:flex-row sm:justify-end",
        )}
      >
        {onCancel && !fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-cancel-button"
            theme="light-slate"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel ||
              O({
                id: "dEgA5A",
              })}
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="mfa-submit-button"
          type="submit"
          theme={submitTheme}
          disabled={loading || disabled || !H}
          className={fullWidthSubmit ? "w-full !h-11" : ""}
        >
          {loading ? <LoadingSpinner /> : null}
          {submitLabel}
        </ThemedButton>
        {onCancel && fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-cancel-button"
            theme="transparent"
            className="w-full !h-11"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel ||
              O({
                id: "dEgA5A",
              })}
          </ThemedButton>
        ) : null}
      </div>
    </form>
  );
}
export {
  MFA_OPEN_SECURITY_SESSION_KEY,
  isPasskeySupported,
  handlePathBody,
  getMfaErrorMessage,
  getPasskeyErrorCode,
  LOW_RECOVERY_CODES_THRESHOLD,
  MfaVerificationForm__,
  MFA_STATUS_CHANGED_EVENT,
  MfaVerificationForm,
  setMfaVerificationState,
  getPasskeyDomains,
  detectBrowserName,
  formatRecoveryCodesText,
  authenticateWithPasskey,
  PASSKEY_NAME_MAX_LENGTH,
};
export { MfaCodeForm };
