import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { LOW_RECOVERY_CODES_THRESHOLD } from "./MfaVerificationForm.tsx";
import { Trans } from "@lingui/react";

import { DialogTitle } from "@headlessui/react";
import type { MouseEvent } from "react";
import { HelpText } from "../../shared/ui/HelpText.tsx";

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
      <DialogTitle className="text-slate-900 dark:text-white text-xl font-semibold" as="h2">
        {remainingCodes === 0 ? (
          <Trans id="You have no recovery codes left" />
        ) : remainingCodes === 1 ? (
          <Trans id="You have 1 recovery code left" />
        ) : (
          <Trans
            id="You have {remainingCodes} recovery codes left"
            values={{
              remainingCodes,
            }}
          />
        )}
      </DialogTitle>
      {remainingCodes <= LOW_RECOVERY_CODES_THRESHOLD ? (
        <HelpText className="mt-1">
          <Trans id="Get new codes in Account, under Security, so that you always have a way to log in." />
        </HelpText>
      ) : null}
      <ThemedButton
        data-element-id="mfa-required-continue-button"
        className="w-full mt-5"
        disabled={isLoading}
        onClick={onContinue}
      >
        {isLoading ? <LoadingSpinner /> : null}
        <Trans id="Continue" />
      </ThemedButton>
    </div>
  );
}
