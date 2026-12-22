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
let value = null;
import { handlePathBody } from "./MfaVerificationFormParts/handlePathBody.jsx";
import { Stack } from "../components/ui/Stack.jsx";
function callback(text) {
  return text.replace(/\D/g, "").slice(0, 6);
}
let value2 = /TypingMind|Electron/i;
let value3 = /; wv\)|FBAN|FBAV|Instagram|Line\//i;
function getPasskeyErrorCode(value4) {
  return value4?.name === "NotAllowedError" || value4?.name === "AbortError"
    ? {
        error: "passkey_cancelled",
      }
    : value4?.name === "InvalidStateError"
      ? {
          error: "passkey_already_registered",
        }
      : {
          error: "passkey_not_verified",
        };
}
async function authenticateWithPasskey() {
  let handlePathBodyResult = await handlePathBody({
    path: "/passkey-options",
  });
  if (!handlePathBodyResult.ok)
    return {
      error: handlePathBodyResult.json,
    };
  try {
    let startAuthenticationResult = await startAuthentication({
      optionsJSON: handlePathBodyResult.json.options,
    });
    return {
      proof: {
        method: "passkey",
        credential: startAuthenticationResult,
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
  let userAgent = window.navigator.userAgent || "";
  return !(isInIframe() || value2.test(userAgent) || value3.test(userAgent));
}
function detectBrowserName() {
  let userAgent = window.navigator.userAgent || "",
    value4 = [
      ["Edge", /Edg\/|EdgiOS\//],
      ["Opera", /OPR\//],
      ["Firefox", /Firefox\/|FxiOS\//],
      ["Chrome", /Chrome\/|CriOS\//],
      ["Safari", /Safari\//],
    ].find(([, value5]) => value5.test(userAgent))?.[0],
    value6 = [
      ["iPhone", /iPhone/],
      ["iPad", /iPad/],
      ["Android", /Android/],
      ["Mac", /Macintosh|Mac OS X/],
      ["Windows", /Windows/],
      ["ChromeOS", /CrOS/],
      ["Linux", /Linux/],
    ].find(([, value5]) => value5.test(userAgent))?.[0];
  return value4 && value6
    ? i18n._({
        id: "TvSdiT",
        values: {
          browser: value4,
          system: value6,
        },
      })
    : value4 ||
        value6 ||
        i18n._({
          id: "FGSN4s",
        });
}
const MfaVerificationForm = () => value;
function getMfaErrorMessage({ json, method }) {
  switch (json?.error) {
    case "invalid_code":
      return method === "recovery_code"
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
      let value4 = Math.max(1, Math.ceil((json.retryAfterSeconds || 900) / 60));
      return value4 === 1
        ? i18n._({
            id: "_k24Ze",
          })
        : i18n._({
            id: "j28dae",
            values: {
              minutes: value4,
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
function getPasskeyDomains(value4) {
  return [
    ...new Set((value4?.passkeys?.items || []).map((item) => item.domain)),
  ];
}
function MfaVerificationForm__(props) {
  return (props?.passkeys?.items || []).filter((item) => item.usableHere);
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
const setMfaVerificationState = (value4) => {
  value = value4;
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
  "data-element-id": value4,
}) {
  let { _: _10 } = useLingui(),
    [state, setState] = React.useState(
      allowAuthenticator ? "totp" : "recovery_code",
    ),
    value5 = allowRecoveryCode && allowAuthenticator,
    [value6, setValue6] = React.useState(""),
    ref = React.useRef(null),
    value7 = React.useId(),
    value8 = React.useId(),
    value9 = React.useId(),
    matches = state === "recovery_code",
    matches2 = matches ? value6.trim().length > 0 : value6.length === 6;
  React.useEffect(() => {
    ref.current?.focus();
  }, [state]);
  React.useEffect(() => {
    if (error) {
      ref.current?.focus();
      ref.current?.select();
    }
  }, [error]);
  return (
    <Stack
      as="form"
      data-element-id={value4}
      onSubmit={(event) => {
        event.preventDefault();
        !matches2 ||
          loading ||
          disabled ||
          onSubmit({
            method: state,
            code: value6.trim(),
          });
      }}
      noValidate={true}
      layout="column"
      gap="2"
    >
      <label htmlFor={value7} className={FIELD_LABEL_CLASS}>
        {matches ? <Trans id="K-6_le" /> : <Trans id="6fd56r" />}
      </label>
      {showHelp ? (
        <div id={value8} className={MUTED_TEXT_CLASS}>
          {matches ? <Trans id="qMF0D3" /> : <Trans id="EoU6br" />}
        </div>
      ) : null}
      <StyledTextInput
        data-element-id="mfa-code-input"
        ref={ref}
        id={value7}
        name={matches ? "recovery-code" : "one-time-code"}
        inputMode={matches ? "text" : "numeric"}
        autoComplete={matches ? "off" : "one-time-code"}
        autoCapitalize="off"
        spellCheck={false}
        maxLength={matches ? 40 : 6}
        placeholder={matches ? "xxxx-xxxx-xxxx-xxxx" : "123456"}
        aria-describedby={
          [showHelp ? value8 : null, error ? value9 : null]
            .filter(Boolean)
            .join(" ") || undefined
        }
        aria-invalid={!!error || undefined}
        className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full font-mono text-base tracking-widest"
        value={value6}
        readOnly={loading || disabled}
        onChange={(event) =>
          setValue6(matches ? event.target.value : callback(event.target.value))
        }
      />
      {value5 || extraMethodAction ? (
        <Stack layout="column" align="start">
          {extraMethodAction}
          {value5 ? (
            <button
              type="button"
              data-element-id="mfa-switch-method-button"
              className={joinClassNames(
                LINK_BUTTON_CLASS,
                extraMethodAction ? "py-1" : "-my-2.5 py-2.5",
              )}
              onClick={() => {
                let state2 = matches ? "totp" : "recovery_code";
                setState(state2);
                setValue6("");
                onMethodChange?.(state2);
              }}
              disabled={loading || disabled}
            >
              {matches ? <Trans id="ThpfvJ" /> : <Trans id="8wYUzl" />}
            </button>
          ) : null}
        </Stack>
      ) : null}
      <div>
        {error ? (
          <Stack
            id={value9}
            role="alert"
            layout="row"
            align="start"
            gap="2"
            mt="2"
            className={joinClassNames(ERROR_NOTICE_CLASS)}
          >
            <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <Stack minZero grow>
              <div>{error}</div>
              {errorAction ? <Stack mt="2">{errorAction}</Stack> : null}
            </Stack>
          </Stack>
        ) : null}
      </div>
      <Stack
        layout="row"
        gap="2"
        mt="2"
        className={joinClassNames(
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
              _10({
                id: "dEgA5A",
              })}
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="mfa-submit-button"
          type="submit"
          theme={submitTheme}
          disabled={loading || disabled || !matches2}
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
              _10({
                id: "dEgA5A",
              })}
          </ThemedButton>
        ) : null}
      </Stack>
    </Stack>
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
