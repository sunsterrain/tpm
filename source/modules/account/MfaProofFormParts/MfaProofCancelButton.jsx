import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";

import { useState } from "react";
import "../MfaProofForm.jsx";
import { MfaCodeForm } from "../MfaVerificationForm.jsx";
import {
  WARNING_NOTICE_CLASS,
  ERROR_NOTICE_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { MutedText } from "../../components/ui/MutedText.jsx";
import { TextLinkButton } from "../../components/ui/TextLinkButton.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import {
  authenticateWithPasskey,
  getMfaErrorMessage,
} from "../MfaVerificationForm.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WarningAlert } from "../../components/blocks/WarningAlert.jsx";
import { InlineWarningIcon } from "../../components/icons/InlineWarningIcon.jsx";
export function MfaProofCancelButton({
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
}) {
  const hasAuthenticator2 = hasAuthenticator || allowRecoveryCode;
  const [_, setMethod] = useState(canUsePasskey ? "passkey" : "code");
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isErrorDismissed, setIsErrorDismissed] = useState(false);
  const visibleError = isErrorDismissed ? null : error;
  const handleSubmit = async (proof) => {
    setIsErrorDismissed(false);
    await onSubmit(proof);
  };
  const chooseMethod = (nextMethod) => {
    setErrorMessage(null);
    setIsErrorDismissed(true);
    setMethod(nextMethod);
    if (nextMethod === "passkey") {
      onMethodChange?.("passkey");
    } else {
      onMethodChange?.(hasAuthenticator ? "totp" : "recovery_code");
    }
  };
  const handleClick = async () => {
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
  if (!canUsePasskey && !hasAuthenticator2)
    return (
      <Column data-element-id={elementID} gap="3">
        <WarningAlert className={joinClassNames(WARNING_NOTICE_CLASS)}>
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
  if (_ === "code" || !canUsePasskey)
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
      {hasAuthenticator2 ? (
        <Column align="start">
          <TextLinkButton
            type="button"
            data-element-id="mfa-use-code-button"
            className="-my-2.5 py-2.5"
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
        <Row
          role="alert"
          align="start"
          gap="2"
          mt="2"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
          <InlineWarningIcon />
          <Stack minZero grow>
            <div>{displayedError}</div>
            {errorAction && !errorMessage ? (
              <Stack mt="2">{errorAction}</Stack>
            ) : null}
          </Stack>
        </Row>
      ) : null}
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
          onClick={handleClick}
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
      </Row>
    </Column>
  );
}
