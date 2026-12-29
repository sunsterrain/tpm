import { SubmitButtonRow } from "../../shared/ui/SubmitButtonRow.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useState, type MouseEvent, type ReactNode } from "react";
import {
  MfaCodeForm,
  authenticateWithPasskey,
  getMfaErrorMessage,
} from "../authentication/MfaVerificationForm.tsx";

import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { Trans } from "@lingui/react";

import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.tsx";
import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.tsx";

interface MfaProofFieldsProps {
  submitLabel: string | undefined;
  submitTheme?: string;
  onSubmit?: (...args: any[]) => void;
  onCancel?: (event: MouseEvent<any>) => void;
  loading: boolean | undefined;
  error: ReactNode;
  errorAction?: ReactNode;
  hasAuthenticator: boolean | undefined;
  canUsePasskey: boolean | undefined;
  allowRecoveryCode?: boolean;
  fullWidthSubmit?: boolean;
  showHelp?: boolean;
  onMethodChange?: (method: string) => void;
  disabled?: boolean;
  unavailableMessage?: string;
  "data-element-id": string | undefined;
}

export function MfaProofFields({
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
  "data-element-id": elementID,
}: MfaProofFieldsProps) {
  const showCodeField = hasAuthenticator || allowRecoveryCode;
  const [method, setMethod] = useState(canUsePasskey ? "passkey" : "code");
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isErrorDismissed, setIsErrorDismissed] = useState(false);
  const visibleError = isErrorDismissed ? null : error;
  const handleSubmit = async (proof: any) => {
    setIsErrorDismissed(false);
    await onSubmit!(proof);
  };
  const chooseMethod = (nextMethod: "passkey" | "code") => {
    setErrorMessage(null);
    setIsErrorDismissed(true);
    setMethod(nextMethod);
    if (nextMethod === "passkey") {
      onMethodChange?.("passkey");
    } else {
      onMethodChange?.(hasAuthenticator ? "totp" : "recovery_code");
    }
  };
  const verifyWithPasskey = async () => {
    setIsAuthenticating(true);
    setErrorMessage(null);
    const { proof, error } = await authenticateWithPasskey();
    setIsAuthenticating(false);
    if (error) {
      setErrorMessage(
        getMfaErrorMessage({
          json: error,
        }),
      );
    } else {
      await handleSubmit(proof);
    }
  };
  if (!canUsePasskey && !showCodeField)
    return (
      <div data-element-id={elementID} className="flex flex-col gap-3">
        <WarningAlert>
          <div className="min-w-0 flex-1">{unavailableMessage}</div>
        </WarningAlert>
        {onCancel ? (
          <div className="flex justify-end">
            <ThemedButton
              data-element-id="mfa-proof-cancel-button"
              theme="light-slate"
              onClick={onCancel}
            >
              <Trans id="Cancel" />
            </ThemedButton>
          </div>
        ) : null}
      </div>
    );
  if (method === "code" || !canUsePasskey)
    return (
      <MfaCodeForm
        data-element-id={elementID}
        submitLabel={submitLabel}
        submitTheme={submitTheme}
        onSubmit={handleSubmit}
        onCancel={onCancel}
        loading={loading}
        error={visibleError}
        errorAction={errorAction}
        allowRecoveryCode={allowRecoveryCode}
        allowAuthenticator={hasAuthenticator}
        fullWidthSubmit={fullWidthSubmit}
        showHelp={showHelp}
        onMethodChange={onMethodChange}
        disabled={disabled}
        extraMethodAction={
          canUsePasskey ? (
            <TextLinkButton
              type="button"
              data-element-id="mfa-use-passkey-button"
              className="py-1"
              disabled={loading || disabled}
              onClick={() => chooseMethod("passkey")}
            >
              <Trans id="Use a passkey instead" />
            </TextLinkButton>
          ) : null
        }
      />
    );
  const isDisabled = loading || isAuthenticating;
  const displayedError = errorMessage || visibleError;
  return (
    <div data-element-id={elementID} className="flex flex-col gap-2">
      {showHelp ? (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          <Trans id="Confirm it's you with your passkey. Your browser will ask for your fingerprint, face, screen lock or a security key." />
        </p>
      ) : null}
      {showCodeField ? (
        <div className="flex flex-col items-start">
          <TextLinkButton
            type="button"
            data-element-id="mfa-use-code-button"
            className="py-2.5 -my-2.5"
            disabled={isDisabled || disabled}
            onClick={() => chooseMethod("code")}
          >
            {hasAuthenticator ? (
              <Trans id="Use your authenticator app instead" />
            ) : (
              <Trans id="Use a recovery code instead" />
            )}
          </TextLinkButton>
        </div>
      ) : null}
      {displayedError ? (
        <div
          role="alert"
          className="flex items-start gap-2 mt-2 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
        >
          <InlineWarningIcon />
          <div className="min-w-0 flex-1">
            <div>{displayedError}</div>
            {errorAction && !errorMessage ? <div className="mt-2">{errorAction}</div> : null}
          </div>
        </div>
      ) : null}
      <SubmitButtonRow fullWidth={fullWidthSubmit}>
        {onCancel && !fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-proof-cancel-button"
            theme="light-slate"
            onClick={onCancel}
            disabled={isDisabled}
          >
            <Trans id="Cancel" />
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="mfa-proof-passkey-button"
          theme={submitTheme}
          disabled={isDisabled || disabled}
          className={`${fullWidthSubmit ? "w-full" : ""} ${fullWidthSubmit ? "!h-11" : ""}`}
          onClick={verifyWithPasskey}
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
            <Trans id="Cancel" />
          </ThemedButton>
        ) : null}
      </SubmitButtonRow>
    </div>
  );
}
