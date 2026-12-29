import { TextLinkButton } from "../../../shared/ui/TextLinkButton.tsx";
import { Trans } from "@lingui/react";
import { LOW_RECOVERY_CODES_THRESHOLD } from "../../authentication/MfaVerificationForm.tsx";
import { TermLabel } from "../ui/TermLabel.tsx";
import { TermValue } from "../ui/TermValue.tsx";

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
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-3">
      <div>
        <TermLabel>
          <Trans id="Recovery codes" />
        </TermLabel>
        <TermValue>
          {hasRecoveryCodes && remaining === 0 ? (
            <Trans id="None left. Get new codes so that you can still log in without your other methods." />
          ) : null}
          {hasRecoveryCodes && isRunningLow ? (
            <span
              data-element-id="user-security-low-codes-warning"
              className="text-amber-700 dark:text-amber-400"
            >
              <Trans
                id="{remaining} of {total} left. Running low."
                values={{
                  remaining,
                  total: recoveryCodeTotal,
                }}
              />
            </span>
          ) : null}
          {hasRecoveryCodes && remaining > LOW_RECOVERY_CODES_THRESHOLD ? (
            <Trans
              id="{remaining} of {total} left"
              values={{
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
        className="py-2.5 -my-2.5"
        disabled={disabled}
        onClick={onRequestNewCodes}
      >
        <Trans id="Get new codes" />
      </TextLinkButton>
    </div>
  );
}
