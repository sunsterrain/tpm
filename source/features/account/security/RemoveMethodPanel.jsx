import { DialogSectionHeading } from "../../../shared/ui/DialogSectionHeading.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ERROR_NOTICE_CLASS } from "../../../shared/ui/AccountFormStyles.js";
import { MutedText } from "../../../shared/ui/MutedText.jsx";
import { Trans } from "@lingui/react";
import { MfaProofCancelButton } from "../MfaProofCancelButton.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { WarningAlert } from "../../../shared/ui/blocks/WarningAlert.jsx";
import { DialogButtonRow } from "../../../shared/ui/layout/DialogButtonRow.jsx";

/** Asks before a two-factor method is removed, with proof of identity when it is needed. */
export function RemoveMethodPanel({
  elementID,
  proofFormElementID,
  title,
  titleClassName,
  description,
  confirmLabel,
  needsProof,
  hasAuthenticator,
  canUsePasskey,
  loading,
  error,
  onConfirm,
  onCancel,
}) {
  return (
    <div data-element-id={`${elementID}-panel`}>
      <Stack space="0.5" mb="4">
        <DialogSectionHeading className={titleClassName}>{title}</DialogSectionHeading>
        <MutedText as="p">{description}</MutedText>
      </Stack>
      {needsProof ? (
        <MfaProofCancelButton
          data-element-id={proofFormElementID}
          submitLabel={confirmLabel}
          submitTheme="red"
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskey}
          onSubmit={onConfirm}
          onCancel={onCancel}
          loading={loading}
          error={error}
          key={String(canUsePasskey)}
        />
      ) : (
        <Column gap="3">
          {error ? (
            <WarningAlert className={joinClassNames(ERROR_NOTICE_CLASS)}>
              <Stack minZero grow>
                {error}
              </Stack>
            </WarningAlert>
          ) : null}
          <DialogButtonRow>
            <ThemedButton
              data-element-id={`${elementID}-cancel-button`}
              theme="light-slate"
              disabled={loading}
              onClick={onCancel}
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
            <ThemedButton
              data-element-id={`${elementID}-confirm-button`}
              theme="red"
              disabled={loading}
              onClick={() => onConfirm()}
            >
              {loading ? <LoadingSpinner /> : null}
              {confirmLabel}
            </ThemedButton>
          </DialogButtonRow>
        </Column>
      )}
    </div>
  );
}
