import {
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { SubmitButtonRow } from "../../shared/ui/SubmitButtonRow.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";

import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { i18n } from "@lingui/core";
import { browserSupportsWebAuthn, startAuthentication } from "@simplewebauthn/browser";
import { isInIframe } from "../../shared/utils/browser.ts";
import { requestMfaEndpoint } from "./requestMfaEndpoint.ts";

import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.tsx";

let json: any = null;
function normalizeOtpCode(text: string) {
  return text.replace(/\D/g, "").slice(0, 6);
}

const APP_USER_AGENT_REGEX = /TypingMind|Electron/i;
const IN_APP_BROWSER_REGEX = /; wv\)|FBAN|FBAV|Instagram|Line\//i;
export function getPasskeyErrorCode(error: any) {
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

export async function authenticateWithPasskey() {
  const pathBody = await requestMfaEndpoint({
    path: "/passkey-options",
  });
  if (!pathBody.ok)
    return {
      error: pathBody.json,
    };
  try {
    const passkeyResponse = await startAuthentication({
      optionsJSON: pathBody.json.options,
    });
    return {
      proof: {
        method: "passkey",
        credential: passkeyResponse,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      error: getPasskeyErrorCode(error),
    };
  }
}

export const MFA_STATUS_CHANGED_EVENT = "tm-org-mfa-status-changed";
export const MFA_OPEN_SECURITY_SESSION_KEY = "TM_ORG_MFA_OPEN_SECURITY";
export const PASSKEY_NAME_MAX_LENGTH = 64;
export const LOW_RECOVERY_CODES_THRESHOLD = 2;
export function isPasskeySupported() {
  if (!browserSupportsWebAuthn()) return false;
  const userAgent = window.navigator.userAgent || "";
  return !(
    isInIframe() ||
    APP_USER_AGENT_REGEX.test(userAgent) ||
    IN_APP_BROWSER_REGEX.test(userAgent)
  );
}

export function detectBrowserName() {
  const userAgent = window.navigator.userAgent || "";
  const browser = [
    ["Edge", /Edg\/|EdgiOS\//],
    ["Opera", /OPR\//],
    ["Firefox", /Firefox\/|FxiOS\//],
    ["Chrome", /Chrome\/|CriOS\//],
    ["Safari", /Safari\//],
  ].find(([, pattern]: any) => pattern.test(userAgent))?.[0];
  const system = [
    ["iPhone", /iPhone/],
    ["iPad", /iPad/],
    ["Android", /Android/],
    ["Mac", /Macintosh|Mac OS X/],
    ["Windows", /Windows/],
    ["ChromeOS", /CrOS/],
    ["Linux", /Linux/],
  ].find(([, pattern]: any) => pattern.test(userAgent))?.[0];
  return browser && system
    ? i18n._("{browser} on {system}", {
        browser,
        system,
      })
    : browser || system || i18n._("Passkey");
}

export const MfaVerificationForm = () => json;
/** @param {{ json: any, method?: any }} response */
export function getMfaErrorMessage({ json, method }: { json: any; method?: string }): string {
  switch (json?.error) {
    case "invalid_code":
      return method === "recovery_code"
        ? i18n._("That recovery code didn't work. Check it and try again, or use another one.")
        : i18n._("That code didn't work. Enter the current code from your authenticator app.");
    case "setup_expired":
      return i18n._("This setup has expired. Start over to get a new QR code.");
    case "mfa_challenge_expired":
      return i18n._("Your login has expired. Start over to get a new email code.");
    case "rate_limited": {
      const minutes = Math.max(1, Math.ceil((json.retryAfterSeconds || 900) / 60));
      return minutes === 1
        ? i18n._("There were too many wrong codes. Try again in 1 minute.")
        : i18n._("There were too many wrong codes. Try again in {minutes} minutes.", {
            minutes,
          });
    }
    case "mfa_already_enabled":
      return i18n._("Your account already has an authenticator app. Refresh the page.");
    case "code_required":
      return i18n._(
        "Confirm it's you with your passkey, a code from your authenticator app or a recovery code.",
      );
    case "authenticator_code_required":
      return i18n._(
        "Confirm it's you with your passkey or a code from your authenticator app. You can't turn off 2FA with a recovery code.",
      );
    case "authenticator_not_enabled":
      return i18n._("The authenticator app was already removed. Refresh the page.");
    case "last_factor":
      return i18n._("This is your only two-factor method. Add another one before you remove it.");
    case "passkey_limit_reached":
      return i18n._("You can have up to 10 passkeys. Remove one to add another.");
    case "passkey_unavailable_here":
      return i18n._("None of your passkeys work at this web address. Use another method.");
    case "passkey_not_verified":
      return i18n._("That passkey didn't work. Try again, or use another method.");
    case "passkey_already_registered":
      return i18n._(
        "This device or security key already has a passkey for your account. Use a different device or security key.",
      );
    case "passkey_not_found":
      return i18n._("This passkey was already removed.");
    case "invalid_passkey_name":
      return i18n._("Enter a name, up to 64 characters.");
    case "passkey_cancelled":
      return i18n._("Your browser's passkey window was closed or timed out. Try again.");
    case "mfa_not_enabled":
      return i18n._(
        "Two-factor authentication is off for your account. Refresh the page and set it up again.",
      );
    case "network_error":
      return i18n._("Couldn't reach TypingMind. Check your connection and try again.");
    default:
      return (
        json?.userMessage || i18n._("Something went wrong on our side. Try again in a minute.")
      );
  }
}

export function getPasskeyDomains(json: Record<string, any>) {
  return [
    ...new Set((json?.passkeys?.items || []).map((passkeysItem: any) => passkeysItem.domain)),
  ];
}

export function getUsablePasskeys(json: Record<string, any>) {
  return (json?.passkeys?.items || []).filter((passkeysItem: any) => passkeysItem.usableHere);
}

export function formatRecoveryCodesText({
  entryName,
  codes,
}: {
  entryName: string | null;
  codes: any[];
}) {
  return [
    i18n._("Recovery codes for {accountName}", {
      accountName: entryName || "TypingMind",
    }),
    i18n._("Each code lets you log in once."),
    "",
    ...codes,
    "",
  ].join("\n");
}

export const setMfaVerificationState = (nextJson: any) => {
  json = nextJson;
};

interface MfaCodeFormProps {
  submitLabel: string | undefined;
  submitTheme?: string;
  onSubmit: (...args: any[]) => void;
  onCancel?: (event: MouseEvent<any>) => void;
  cancelLabel?: boolean;
  error: ReactNode;
  errorAction?: ReactNode;
  loading: boolean | undefined;
  allowRecoveryCode?: boolean;
  allowAuthenticator?: boolean;
  fullWidthSubmit?: boolean;
  showHelp?: boolean;
  onMethodChange?: (method: string) => void;
  extraMethodAction?: ReactNode;
  disabled?: boolean;
  "data-element-id": string | undefined;
}

export function MfaCodeForm({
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
}: MfaCodeFormProps) {
  const { _: translate } = useLingui();
  const [nextMethod, setNextMethod] = useState(allowAuthenticator ? "totp" : "recovery_code");
  const canSwitchMethod = allowRecoveryCode && allowAuthenticator;
  const [enteredCode, setEnteredCode] = useState("");
  const codeInputRef = useRef<HTMLInputElement | null>(null);
  const id = useId();
  const helpID = useId();
  const errorID = useId();
  const usesRecoveryCode = nextMethod === "recovery_code";
  const isCodeComplete = usesRecoveryCode
    ? enteredCode.trim().length > 0
    : enteredCode.length === 6;
  useEffect(() => {
    codeInputRef.current?.focus();
  }, [nextMethod]);
  useEffect(() => {
    if (error) {
      codeInputRef.current?.focus();
      codeInputRef.current?.select();
    }
  }, [error]);
  return (
    <form
      data-element-id={formElementID}
      onSubmit={(event) => {
        event.preventDefault();
        if (!(!isCodeComplete || loading || disabled)) {
          onSubmit({
            method: nextMethod,
            code: enteredCode.trim(),
          });
        }
      }}
      noValidate={true}
      className="flex flex-col gap-2"
    >
      <FormLabel htmlFor={id}>
        {usesRecoveryCode ? (
          <Trans id="Recovery code" />
        ) : (
          <Trans id="Code from your authenticator app" />
        )}
      </FormLabel>
      {showHelp ? (
        <div className="text-sm text-slate-600 dark:text-slate-400" id={helpID}>
          {usesRecoveryCode ? (
            <Trans id="Enter one of your recovery codes." />
          ) : (
            <Trans id="Enter the 6-digit code that the app shows now." />
          )}
        </div>
      ) : null}
      <MfaCodeInput
        data-element-id="mfa-code-input"
        ref={codeInputRef}
        id={id}
        name={usesRecoveryCode ? "recovery-code" : "one-time-code"}
        inputMode={usesRecoveryCode ? "text" : "numeric"}
        autoComplete={usesRecoveryCode ? "off" : "one-time-code"}
        autoCapitalize="off"
        spellCheck={false}
        maxLength={usesRecoveryCode ? 40 : 6}
        placeholder={usesRecoveryCode ? "xxxx-xxxx-xxxx-xxxx" : "123456"}
        aria-describedby={
          [showHelp ? helpID : null, error ? errorID : null].filter(Boolean).join(" ") || undefined
        }
        aria-invalid={!!error || undefined}
        value={enteredCode}
        readOnly={loading || disabled}
        onChange={(event) =>
          setEnteredCode(
            usesRecoveryCode ? event.target.value : normalizeOtpCode(event.target.value),
          )
        }
      />
      {canSwitchMethod || extraMethodAction ? (
        <div className="flex flex-col items-start">
          {extraMethodAction}
          {canSwitchMethod ? (
            <TextLinkButton
              type="button"
              data-element-id="mfa-switch-method-button"
              className={`${extraMethodAction ? "py-1" : ""} ${extraMethodAction ? "" : "py-2.5"} ${extraMethodAction ? "" : "-my-2.5"}`}
              onClick={() => {
                const nextMethod = usesRecoveryCode ? "totp" : "recovery_code";
                setNextMethod(nextMethod);
                setEnteredCode("");
                onMethodChange?.(nextMethod);
              }}
              disabled={loading || disabled}
            >
              {usesRecoveryCode ? (
                <Trans id="Use your authenticator app instead" />
              ) : (
                <Trans id="Use a recovery code instead" />
              )}
            </TextLinkButton>
          ) : null}
        </div>
      ) : null}
      <div>
        {error ? (
          <div
            id={errorID}
            role="alert"
            className="flex items-start gap-2 mt-2 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
          >
            <InlineWarningIcon />
            <div className="min-w-0 flex-1">
              <div>{error}</div>
              {errorAction ? <div className="mt-2">{errorAction}</div> : null}
            </div>
          </div>
        ) : null}
      </div>
      <SubmitButtonRow fullWidth={fullWidthSubmit}>
        {onCancel && !fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-cancel-button"
            theme="light-slate"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel || translate("Cancel")}
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="mfa-submit-button"
          type="submit"
          theme={submitTheme}
          disabled={loading || disabled || !isCodeComplete}
          className={`${fullWidthSubmit ? "w-full" : ""} ${fullWidthSubmit ? "!h-11" : ""}`}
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
            {cancelLabel || translate("Cancel")}
          </ThemedButton>
        ) : null}
      </SubmitButtonRow>
    </form>
  );
}

function MfaCodeInput(props: ComponentProps<"input">) {
  return (
    <StyledTextInput
      className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full font-mono text-base tracking-widest"
      {...props}
    />
  );
}
