import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { LOW_RECOVERY_CODES_THRESHOLD } from "./MfaVerificationForm.tsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { DialogTitleText } from "../../shared/ui/DialogTitleText.tsx";
import type { MouseEvent } from "react";

interface MfaRecoveryCodesLeftPanelProps {
  remainingCodes: any;
  isLoading: boolean;
  onContinue: (event: MouseEvent<any>) => void;
}

/** Shown after a recovery code was used: how many are left. */
export function MfaRecoveryCodesLeftPanel({
  remainingCodes,
  isLoading,
  onContinue,
}: MfaRecoveryCodesLeftPanelProps) {
  return (
    <div data-element-id="mfa-required-codes-left-panel">
      <DialogTitleText as="h2" tone="strong" scale="xl" weight="semibold">
        {remainingCodes === 0 ? (
          <Trans id="DKqNKj" /* You have no recovery codes left */ />
        ) : remainingCodes === 1 ? (
          <Trans id="B39-9u" /* You have 1 recovery code left */ />
        ) : (
          <Trans
            id="WEtkTA"
            /* You have {remainingCodes} recovery codes left */ values={{
              remainingCodes,
            }}
          />
        )}
      </DialogTitleText>
      {remainingCodes <= LOW_RECOVERY_CODES_THRESHOLD ? (
        <Paragraph mt="1" look="muted">
          <Trans
            id="OFrY7i" /* Get new codes in Account, under Security, so that you always have a way to log in. */
          />
        </Paragraph>
      ) : null}
      <ThemedButton
        data-element-id="mfa-required-continue-button"
        fullWidth
        mt="5"
        disabled={isLoading}
        onClick={onContinue}
      >
        {isLoading ? <LoadingSpinner /> : null}
        <Trans id="xGVfLh" /* Continue */ />
      </ThemedButton>
    </div>
  );
}
