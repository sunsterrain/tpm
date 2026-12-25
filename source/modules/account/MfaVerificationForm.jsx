import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useId, useRef, useState } from "react";
import { ERROR_NOTICE_CLASS } from "../ui/AccountFormStyles.jsx";
import { FormLabel } from "../components/ui/FormLabel.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { i18n } from "@lingui/core";
import {
  browserSupportsWebAuthn,
  startAuthentication,
} from "@simplewebauthn/browser";
import { isInIframe } from "../ChatUtilities.jsx";
let json = null;
import { handlePathBody } from "./MfaVerificationFormParts/handlePathBody.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
function normalizeOtpCode(text) {
  return text.replace(/\D/g, "").slice(0, 6);
}
const APP_USER_AGENT_REGEX = /TypingMind|Electron/i;
const IN_APP_BROWSER_REGEX = /; wv\)|FBAN|FBAV|Instagram|Line\//i;
function getPasskeyErrorCode(error) {
  if (error?.name === "NotAllowedError" || error?.name === "AbortError") {
    return {
      error: "passkey_cancelled",
    };
  }
  if (error?.name === "InvalidStateError") {
    return {
      error: "passkey_already_registered",
    };
  }
  return {
    error: "passkey_not_verified",
  };
}
async function authenticateWithPasskey() {
  const handlePathBodyResult = await handlePathBody({
    path: "/passkey-options",
  });
  if (!handlePathBodyResult.ok)
    return {
      error: handlePathBodyResult.json,
    };
  try {
    const startAuthenticationResult = await startAuthentication({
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
  const userAgent = window.navigator.userAgent || "";
  return !(
    isInIframe() ||
    APP_USER_AGENT_REGEX.test(userAgent) ||
    IN_APP_BROWSER_REGEX.test(userAgent)
  );
}
function detectBrowserName() {
  const userAgent = window.navigator.userAgent || "";
  const browser = [
    ["Edge", /Edg\/|EdgiOS\//],
    ["Opera", /OPR\//],
    ["Firefox", /Firefox\/|FxiOS\//],
    ["Chrome", /Chrome\/|CriOS\//],
    ["Safari", /Safari\//],
  ].find(([, pattern]) => pattern.test(userAgent))?.[0];
  const system = [
    ["iPhone", /iPhone/],
    ["iPad", /iPad/],
    ["Android", /Android/],
    ["Mac", /Macintosh|Mac OS X/],
    ["Windows", /Windows/],
    ["ChromeOS", /CrOS/],
    ["Linux", /Linux/],
  ].find(([, pattern]) => pattern.test(userAgent))?.[0];
  return browser && system
    ? i18n._({
        id: "TvSdiT" /* {browser} on {system} */,
        values: {
          browser,
          system,
        },
      })
    : browser ||
        system ||
        i18n._({
          id: "FGSN4s" /* Passkey */,
        });
}
const MfaVerificationForm = () => json;
function getMfaErrorMessage({ json, method }) {
  switch (json?.error) {
    case "invalid_code":
      return method === "recovery_code"
        ? i18n._({
            id: "82cEKV" /* That recovery code didn't work. Check it and try again, or use another one. */,
          })
        : i18n._({
            id: "Mm8NAu" /* That code didn't work. Enter the current code from your authenticator app. */,
          });
    case "setup_expired":
      return i18n._({
        id: "yHIFj7" /* This setup has expired. Start over to get a new QR code. */,
      });
    case "mfa_challenge_expired":
      return i18n._({
        id: "eAAYfy" /* Your login has expired. Start over to get a new email code. */,
      });
    case "rate_limited": {
      const minutes = Math.max(
        1,
        Math.ceil((json.retryAfterSeconds || 900) / 60),
      );
      return minutes === 1
        ? i18n._({
            id: "_k24Ze" /* There were too many wrong codes. Try again in 1 minute. */,
          })
        : i18n._({
            id: "j28dae" /* There were too many wrong codes. Try again in {minutes} minutes. */,
            values: {
              minutes,
            },
          });
    }
    case "mfa_already_enabled":
      return i18n._({
        id: "m73Kww" /* Your account already has an authenticator app. Refresh the page. */,
      });
    case "code_required":
      return i18n._({
        id: "Dce2in" /* Confirm it's you with your passkey, a code from your authenticator app or a recovery code. */,
      });
    case "authenticator_code_required":
      return i18n._({
        id: "sacXeJ" /* Confirm it's you with your passkey or a code from your authenticator app. You can't turn o... */,
      });
    case "authenticator_not_enabled":
      return i18n._({
        id: "xEuWX1" /* The authenticator app was already removed. Refresh the page. */,
      });
    case "last_factor":
      return i18n._({
        id: "pB6f13" /* This is your only two-factor method. Add another one before you remove it. */,
      });
    case "passkey_limit_reached":
      return i18n._({
        id: "ZR-0ef" /* You can have up to 10 passkeys. Remove one to add another. */,
      });
    case "passkey_unavailable_here":
      return i18n._({
        id: "BOjwFg" /* None of your passkeys work at this web address. Use another method. */,
      });
    case "passkey_not_verified":
      return i18n._({
        id: "jJKrv7" /* That passkey didn't work. Try again, or use another method. */,
      });
    case "passkey_already_registered":
      return i18n._({
        id: "AwEveD" /* This device or security key already has a passkey for your account. Use a different device... */,
      });
    case "passkey_not_found":
      return i18n._({
        id: "juBu7K" /* This passkey was already removed. */,
      });
    case "invalid_passkey_name":
      return i18n._({
        id: "FLy73o" /* Enter a name, up to 64 characters. */,
      });
    case "passkey_cancelled":
      return i18n._({
        id: "Nlk2T3" /* Your browser's passkey window was closed or timed out. Try again. */,
      });
    case "mfa_not_enabled":
      return i18n._({
        id: "e-wF4J" /* Two-factor authentication is off for your account. Refresh the page and set it up again. */,
      });
    case "network_error":
      return i18n._({
        id: "I842-s" /* Couldn't reach TypingMind. Check your connection and try again. */,
      });
    default:
      return (
        json?.userMessage ||
        i18n._({
          id: "UFv3pa" /* Something went wrong on our side. Try again in a minute. */,
        })
      );
  }
}
function getPasskeyDomains(json) {
  return [
    ...new Set(
      (json?.passkeys?.items || []).map((passkeysItem) => passkeysItem.domain),
    ),
  ];
}
function MfaVerificationForm__(json) {
  return (json?.passkeys?.items || []).filter(
    (passkeysItem) => passkeysItem.usableHere,
  );
}
function formatRecoveryCodesText({ entryName, codes }) {
  return [
    i18n._({
      id: "H0yPRM" /* Recovery codes for {accountName} */,
      values: {
        accountName: entryName || "TypingMind",
      },
    }),
    i18n._({
      id: "Be4zXU" /* Each code lets you log in once. */,
    }),
    "",
    ...codes,
    "",
  ].join("\n");
}
const setMfaVerificationState = (json2) => {
  json = json2;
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
  "data-element-id": formElementID,
}) {
  const { _: translate } = useLingui();
  const [state, setState] = useState(
    allowAuthenticator ? "totp" : "recovery_code",
  );
  const canSwitchMethod = allowRecoveryCode && allowAuthenticator;
  const [enteredCode, setEnteredCode] = useState("");
  const styledTextInputRef = useRef(null);
  const id = useId();
  const helpID = useId();
  const errorID = useId();
  const matches = state === "recovery_code";
  const matches2 = matches
    ? enteredCode.trim().length > 0
    : enteredCode.length === 6;
  useEffect(() => {
    styledTextInputRef.current?.focus();
  }, [state]);
  useEffect(() => {
    if (error) {
      styledTextInputRef.current?.focus();
      styledTextInputRef.current?.select();
    }
  }, [error]);
  return (
    <Column
      as="form"
      data-element-id={formElementID}
      onSubmit={(event) => {
        event.preventDefault();
        if (!(!matches2 || loading || disabled)) {
          onSubmit({
            method: state,
            code: enteredCode.trim(),
          });
        }
      }}
      noValidate={true}
      gap="2"
    >
      <FormLabel htmlFor={id}>
        {matches ? (
          <Trans id="K-6_le" /* Recovery code */ />
        ) : (
          <Trans id="6fd56r" /* Code from your authenticator app */ />
        )}
      </FormLabel>
      {showHelp ? (
        <MutedText id={helpID}>
          {matches ? (
            <Trans id="qMF0D3" /* Enter one of your recovery codes. */ />
          ) : (
            <Trans
              id="EoU6br" /* Enter the 6-digit code that the app shows now. */
            />
          )}
        </MutedText>
      ) : null}
      <StyledTextInput
        data-element-id="mfa-code-input"
        ref={styledTextInputRef}
        id={id}
        name={matches ? "recovery-code" : "one-time-code"}
        inputMode={matches ? "text" : "numeric"}
        autoComplete={matches ? "off" : "one-time-code"}
        autoCapitalize="off"
        spellCheck={false}
        maxLength={matches ? 40 : 6}
        placeholder={matches ? "xxxx-xxxx-xxxx-xxxx" : "123456"}
        aria-describedby={
          [showHelp ? helpID : null, error ? errorID : null]
            .filter(Boolean)
            .join(" ") || undefined
        }
        aria-invalid={!!error || undefined}
        className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full font-mono text-base tracking-widest"
        value={enteredCode}
        readOnly={loading || disabled}
        onChange={(event) =>
          setEnteredCode(
            matches ? event.target.value : normalizeOtpCode(event.target.value),
          )
        }
      />
      {canSwitchMethod || extraMethodAction ? (
        <Column align="start">
          {extraMethodAction}
          {canSwitchMethod ? (
            <TextLinkButton
              type="button"
              data-element-id="mfa-switch-method-button"
              className={extraMethodAction ? "py-1" : "-my-2.5 py-2.5"}
              onClick={() => {
                const nextMethod = matches ? "totp" : "recovery_code";
                setState(nextMethod);
                setEnteredCode("");
                onMethodChange?.(nextMethod);
              }}
              disabled={loading || disabled}
            >
              {matches ? (
                <Trans id="ThpfvJ" /* Use your authenticator app instead */ />
              ) : (
                <Trans id="8wYUzl" /* Use a recovery code instead */ />
              )}
            </TextLinkButton>
          ) : null}
        </Column>
      ) : null}
      <div>
        {error ? (
          <Row
            id={errorID}
            role="alert"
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
          </Row>
        ) : null}
      </div>
      <Row
        gap="2"
        mt="2"
        className={joinClassNames(
          fullWidthSubmit
            ? "flex-col"
            : "flex-col-reverse sm:flex-row sm:justify-end",
        )}
        align="none"
      >
        {onCancel && !fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-cancel-button"
            theme="light-slate"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel ||
              translate({
                id: "dEgA5A" /* Cancel */,
              })}
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="mfa-submit-button"
          type="submit"
          theme={submitTheme}
          disabled={loading || disabled || !matches2}
          fullWidth={fullWidthSubmit}
          height={fullWidthSubmit ? "11" : undefined}
        >
          {loading ? <LoadingSpinner /> : null}
          {submitLabel}
        </ThemedButton>
        {onCancel && fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-cancel-button"
            theme="transparent"
            fullWidth
            height="11"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel ||
              translate({
                id: "dEgA5A" /* Cancel */,
              })}
          </ThemedButton>
        ) : null}
      </Row>
    </Column>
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
