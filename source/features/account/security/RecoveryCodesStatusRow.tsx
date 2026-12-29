import { Text } from "../../../shared/ui/Text.tsx";
import { TextLinkButton } from "../../../shared/ui/TextLinkButton.tsx";
import { Trans } from "@lingui/react";
import { LOW_RECOVERY_CODES_THRESHOLD } from "../../authentication/MfaVerificationForm.tsx";
import { TermLabel } from "../ui/TermLabel.tsx";
import { TermValue } from "../ui/TermValue.tsx";
import { RecoveryCodesRow } from "../AccountSecuritySectionContentElements.tsx";
import type { MouseEventHandler } from "react";

interface RecoveryCodesStatusRowProps {
  hasRecoveryCodes: boolean;
  remaining: any;
  recoveryCodeTotal: any;
  isRunningLow: boolean;
  disabled: boolean;
  onRequestNewCodes: MouseEventHandler<HTMLButtonElement>;
}

/** How many recovery codes are left, and the button for a new set. */
export function RecoveryCodesStatusRow({
  hasRecoveryCodes,
  remaining,
  recoveryCodeTotal,
  isRunningLow,
  disabled,
  onRequestNewCodes,
}: RecoveryCodesStatusRowProps) {
  return (
    <RecoveryCodesRow>
      <div>
        <TermLabel>
          <Trans id="x5rgeJ" /* Recovery codes */ />
        </TermLabel>
        <TermValue>
          {hasRecoveryCodes && remaining === 0 ? (
            <Trans
              id="pHea0a" /* None left. Get new codes so that you can still log in without your other methods. */
            />
          ) : null}
          {hasRecoveryCodes && isRunningLow ? (
            <Text data-element-id="user-security-low-codes-warning" tone="amber-700 | amber-400">
              <Trans
                id="nX4FfC"
                /* {remaining} of {total} left. Running low. */ values={{
                  remaining,
                  total: recoveryCodeTotal,
                }}
              />
            </Text>
          ) : null}
          {hasRecoveryCodes && remaining > LOW_RECOVERY_CODES_THRESHOLD ? (
            <Trans
              id="UWAieZ"
              /* {remaining} of {total} left */ values={{
                remaining,
                total: recoveryCodeTotal,
              }}
            />
          ) : null}
        </TermValue>
      </div>
      <TextLinkButton
        type="button"
        data-element-id="user-security-new-codes-button"
        py="2.5"
        my="-2.5"
        disabled={disabled}
        onClick={onRequestNewCodes}
      >
        <Trans id="xMp41t" /* Get new codes */ />
      </TextLinkButton>
    </RecoveryCodesRow>
  );
}
