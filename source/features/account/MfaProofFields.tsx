import { SubmitButtonRow } from "../../shared/ui/SubmitButtonRow.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useState } from "react";
import {
  MfaCodeForm,
  authenticateWithPasskey,
  getMfaErrorMessage,
} from "../authentication/MfaVerificationForm.tsx";
import { MutedText } from "../../shared/ui/MutedText.tsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.tsx";
import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.tsx";
import type { MouseEvent, ReactNode } from "react";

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
      <Column data-element-id={elementID} gap="3">
        <WarningAlert>
          <Stack minZero grow>
            {unavailableMessage}
          </Stack>
        </WarningAlert>
        {onCancel ? (
          <Row justify="end" align="none">
            <ThemedButton
              data-element-id="mfa-proof-cancel-button"
              theme="light-slate"
              onClick={onCancel}
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
          </Row>
        ) : null}
      </Column>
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
              padding="y1"
              disabled={loading || disabled}
              onClick={() => chooseMethod("passkey")}
            >
              <Trans id="IPYRha" /* Use a passkey instead */ />
            </TextLinkButton>
          ) : null
        }
      />
    );
  const isDisabled = loading || isAuthenticating;
  const displayedError = errorMessage || visibleError;
  return (
    <Column data-element-id={elementID} gap="2">
      {showHelp ? (
        <MutedText as="p">
          <Trans
            id="5gGH3B" /* Confirm it's you with your passkey. Your browser will ask for your fingerprint, face, scre... */
          />
        </MutedText>
      ) : null}
      {showCodeField ? (
        <Column align="start">
          <TextLinkButton
            type="button"
            data-element-id="mfa-use-code-button"
            py="2.5"
            my="-2.5"
            disabled={isDisabled || disabled}
            onClick={() => chooseMethod("code")}
          >
            {hasAuthenticator ? (
              <Trans id="ThpfvJ" /* Use your authenticator app instead */ />
            ) : (
              <Trans id="8wYUzl" /* Use a recovery code instead */ />
            )}
          </TextLinkButton>
        </Column>
      ) : null}
      {displayedError ? (
        <Row role="alert" align="start" gap="2" mt="2" surface="errorNotice">
          <InlineWarningIcon />
          <Stack minZero grow>
            <div>{displayedError}</div>
            {errorAction && !errorMessage ? <Stack mt="2">{errorAction}</Stack> : null}
          </Stack>
        </Row>
      ) : null}
      <SubmitButtonRow fullWidth={fullWidthSubmit}>
        {onCancel && !fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-proof-cancel-button"
            theme="light-slate"
            onClick={onCancel}
            disabled={isDisabled}
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="mfa-proof-passkey-button"
          theme={submitTheme}
          disabled={isDisabled || disabled}
          fullWidth={fullWidthSubmit}
          height={fullWidthSubmit ? "11" : undefined}
          onClick={verifyWithPasskey}
        >
          {isDisabled ? <LoadingSpinner /> : null}
          {submitLabel}
        </ThemedButton>
        {onCancel && fullWidthSubmit ? (
          <ThemedButton
            data-element-id="mfa-proof-cancel-button"
            theme="transparent"
            fullWidth
            height="11"
            onClick={onCancel}
            disabled={isDisabled}
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ThemedButton>
        ) : null}
      </SubmitButtonRow>
    </Column>
  );
}
