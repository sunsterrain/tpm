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
  "data-element-id": O,
}) {
  let S = hasAuthenticator || allowRecoveryCode,
    [_, L] = React.useState(canUsePasskey ? "passkey" : "code"),
    [A, E] = React.useState(false),
    [R, T] = React.useState(null),
    [I, P] = React.useState(false),
    B = I ? null : error,
    H = async (e) => {
      P(false);
      await onSubmit(e);
    },
    M = (e) => {
      (T(null), P(true), L(e), "passkey" === e)
        ? onMethodChange?.("passkey")
        : onMethodChange?.(hasAuthenticator ? "totp" : "recovery_code");
    },
    D = async () => {
      E(true);
      T(null);
      let { proof, error: t } = await authenticateWithPasskey();
      (E(false), t)
        ? T(
            getMfaErrorMessage({
              json: t,
            }),
          )
        : await H(proof);
    };
  if (!canUsePasskey && !S)
    return (
      <div data-element-id={O} className="flex flex-col gap-3">
        <div
          role="alert"
          className={joinClassNames(
            WARNING_NOTICE_CLASS,
            "flex items-start gap-2",
          )}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="min-w-0 flex-1">{unavailableMessage}</div>
        </div>
        {onCancel ? (
          <div className="flex justify-end">
            <ThemedButton
              data-element-id="mfa-proof-cancel-button"
              theme="light-slate"
              onClick={onCancel}
            >
              <Trans id="dEgA5A" />
            </ThemedButton>
          </div>
        ) : null}
      </div>
    );
  if ("code" === _ || !canUsePasskey)
    return (
      <MfaCodeForm
        data-element-id={O}
        submitLabel={submitLabel}
        submitTheme={submitTheme}
        onSubmit={H}
        onCancel={onCancel}
        loading={loading}
        error={B}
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
              onClick={() => M("passkey")}
            >
              <Trans id="IPYRha" />
            </button>
          ) : null
        }
      />
    );
  let U = loading || A,
    z = R || B;
  return (
    <div data-element-id={O} className="flex flex-col gap-2">
      {showHelp ? (
        <p className={MUTED_TEXT_CLASS}>
          <Trans id="5gGH3B" />
        </p>
      ) : null}
      {S ? (
        <div className="flex flex-col items-start">
          <button
            type="button"
            data-element-id="mfa-use-code-button"
            className={joinClassNames(LINK_BUTTON_CLASS, "-my-2.5 py-2.5")}
            disabled={U || disabled}
            onClick={() => M("code")}
          >
            {hasAuthenticator ? <Trans id="ThpfvJ" /> : <Trans id="8wYUzl" />}
          </button>
        </div>
      ) : null}
      {z ? (
        <div
          role="alert"
          className={joinClassNames(
            ERROR_NOTICE_CLASS,
            "mt-2 flex items-start gap-2",
          )}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="min-w-0 flex-1">
            <div>{z}</div>
            {errorAction && !R ? (
              <div className="mt-2">{errorAction}</div>
            ) : null}
          </div>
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
            disabled={U}
          >
            <Trans id="dEgA5A" />
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="mfa-proof-passkey-button"
          theme={submitTheme}
          disabled={U || disabled}
          className={fullWidthSubmit ? "w-full !h-11" : ""}
          onClick={D}
        >
          {U ? <LoadingSpinner /> : null}
          {submitLabel}
        </ThemedButton>
        {onCancel && fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-proof-cancel-button"
            theme="transparent"
            className="w-full !h-11"
            onClick={onCancel}
            disabled={U}
          >
            <Trans id="dEgA5A" />
          </ThemedButton>
        ) : null}
      </div>
    </div>
  );
}
