import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { MUTED_TEXT_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { LOW_RECOVERY_CODES_THRESHOLD } from "./MfaVerificationForm.jsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { DialogTitleText } from "../../shared/ui/DialogTitleText.jsx";

/** Shown after a recovery code was used: how many are left. */
export function MfaRecoveryCodesLeftPanel({ remainingCodes, isLoading, onContinue }) {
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
        <Paragraph mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
