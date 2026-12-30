import { DialogSectionHeading } from "../../../shared/ui/DialogSectionHeading.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { Trans } from "@lingui/react";
import { MfaProofFields } from "../MfaProofFields.tsx";

import { WarningAlert } from "../../../shared/ui/blocks/WarningAlert.tsx";
import { DialogButtonRow } from "../../../shared/ui/layout/DialogButtonRow.tsx";
import type { MouseEvent, ReactNode } from "react";
import { HelpText } from "../../../shared/ui/HelpText.tsx";

interface RemoveMethodPanelProps {
  elementID: string | undefined;
  proofFormElementID: string | undefined;
  title: ReactNode;
  titleClassName?: string;
  description: ReactNode;
  confirmLabel: string | undefined;
  needsProof?: boolean;
  hasAuthenticator?: boolean;
  canUsePasskey?: boolean;
  loading?: boolean;
  error?: ReactNode;
  onConfirm?: () => void;
  onCancel?: (event: MouseEvent<any>) => void;
}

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
}: RemoveMethodPanelProps) {
  return (
    <div data-element-id={`${elementID}-panel`}>
      <div className="space-y-0.5 mb-4">
        <DialogSectionHeading className={titleClassName}>{title}</DialogSectionHeading>
        <HelpText>{description}</HelpText>
      </div>
      {needsProof ? (
        <MfaProofFields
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
        <div className="flex flex-col gap-3">
          {error ? (
            <WarningAlert tone="error">
              <div className="min-w-0 flex-1">{error}</div>
            </WarningAlert>
          ) : null}
          <DialogButtonRow>
            <ThemedButton
              data-element-id={`${elementID}-cancel-button`}
              theme="light-slate"
              disabled={loading}
              onClick={onCancel}
            >
              <Trans id="Cancel" />
            </ThemedButton>
            <ThemedButton
              data-element-id={`${elementID}-confirm-button`}
              theme="red"
              disabled={loading}
              onClick={() => onConfirm!()}
            >
              {loading ? <LoadingSpinner /> : null}
              {confirmLabel}
            </ThemedButton>
          </DialogButtonRow>
        </div>
      )}
    </div>
  );
}
