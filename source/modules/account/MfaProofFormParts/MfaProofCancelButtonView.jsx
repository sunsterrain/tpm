import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import * as React from "react";
import "../MfaProofForm.jsx";
import { MfaCodeForm } from "../MfaVerificationForm.jsx";
import {
  WARNING_NOTICE_CLASS,
  LINK_BUTTON_CLASS,
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import {
  authenticateWithPasskey,
  getMfaErrorMessage,
} from "../MfaVerificationForm.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
export function MfaProofCancelButtonView({
  submitLabel,
  submitTheme = "blue",
  onSubmit,
  onCancel,
  loading,
  error,
  errorAction,
  hasAuthenticator,
  canUsePasskey,
  allowRecoveryCode = true,
  fullWidthSubmit = false,
  showHelp = true,
  onMethodChange,
  disabled = false,
  unavailableMessage,
  "data-element-id": value,
}) {
  let value2 = hasAuthenticator || allowRecoveryCode,
    [_, callback] = React.useState(canUsePasskey ? "passkey" : "code"),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    [flag2, setFlag2] = React.useState(false),
    error2 = flag2 ? null : error,
    handleSubmit = async (value3) => {
      setFlag2(false);
      await onSubmit(value3);
    },
    callback2 = (value3) => {
      (setState(null), setFlag2(true), callback(value3), "passkey" === value3)
        ? onMethodChange?.("passkey")
        : onMethodChange?.(hasAuthenticator ? "totp" : "recovery_code");
    },
    handleClick = async () => {
      setFlag(true);
      setState(null);
      let { proof, error: error3 } = await authenticateWithPasskey();
      (setFlag(false), error3)
        ? setState(
            getMfaErrorMessage({
              json: error3,
            }),
          )
        : await handleSubmit(proof);
    };
  if (!canUsePasskey && !value2)
    return (
      <Stack data-element-id={value} layout="column" gap="3">
        <div
          role="alert"
          className={joinClassNames(
            WARNING_NOTICE_CLASS,
            "flex items-start gap-2",
          )}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <Stack grow minZero>
            {unavailableMessage}
          </Stack>
        </div>
        {onCancel ? (
          <Stack layout="row" justify="end">
            <ThemedButton
              data-element-id="mfa-proof-cancel-button"
              theme="light-slate"
              onClick={onCancel}
            >
              <Trans id="dEgA5A" />
            </ThemedButton>
          </Stack>
        ) : null}
      </Stack>
    );
  if ("code" === _ || !canUsePasskey)
    return (
      <MfaCodeForm
        data-element-id={value}
        submitLabel={submitLabel}
        submitTheme={submitTheme}
        onSubmit={handleSubmit}
        onCancel={onCancel}
        loading={loading}
        error={error2}
        errorAction={errorAction}
        allowRecoveryCode={allowRecoveryCode}
        allowAuthenticator={hasAuthenticator}
        fullWidthSubmit={fullWidthSubmit}
        showHelp={showHelp}
        onMethodChange={onMethodChange}
        disabled={disabled}
        extraMethodAction={
          canUsePasskey ? (
            <button
              type="button"
              data-element-id="mfa-use-passkey-button"
              className={joinClassNames(LINK_BUTTON_CLASS, "py-1")}
              disabled={loading || disabled}
              onClick={() => callback2("passkey")}
            >
              <Trans id="IPYRha" />
            </button>
          ) : null
        }
      />
    );
  let isDisabled = loading || flag,
    value4 = state || error2;
  return (
    <Stack data-element-id={value} layout="column" gap="2">
      {showHelp ? (
        <p className={MUTED_TEXT_CLASS}>
          <Trans id="5gGH3B" />
        </p>
      ) : null}
      {value2 ? (
        <Stack layout="column" align="start">
          <button
            type="button"
            data-element-id="mfa-use-code-button"
            className={joinClassNames(LINK_BUTTON_CLASS, "-my-2.5 py-2.5")}
            disabled={isDisabled || disabled}
            onClick={() => callback2("code")}
          >
            {hasAuthenticator ? <Trans id="ThpfvJ" /> : <Trans id="8wYUzl" />}
          </button>
        </Stack>
      ) : null}
      {value4 ? (
        <div
          role="alert"
          className={joinClassNames(
            ERROR_NOTICE_CLASS,
            "mt-2 flex items-start gap-2",
          )}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <Stack grow minZero>
            <div>{value4}</div>
            {errorAction && !state ? (
              <div className="mt-2">{errorAction}</div>
            ) : null}
          </Stack>
        </div>
      ) : null}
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
            data-element-id="mfa-proof-cancel-button"
            theme="light-slate"
            onClick={onCancel}
            disabled={isDisabled}
          >
            <Trans id="dEgA5A" />
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="mfa-proof-passkey-button"
          theme={submitTheme}
          disabled={isDisabled || disabled}
          className={fullWidthSubmit ? "w-full !h-11" : ""}
          onClick={handleClick}
        >
          {isDisabled ? <LoadingSpinner /> : null}
          {submitLabel}
        </ThemedButton>
        {onCancel && fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-proof-cancel-button"
            theme="transparent"
            className="w-full !h-11"
            onClick={onCancel}
            disabled={isDisabled}
          >
            <Trans id="dEgA5A" />
          </ThemedButton>
        ) : null}
      </div>
    </Stack>
  );
}
