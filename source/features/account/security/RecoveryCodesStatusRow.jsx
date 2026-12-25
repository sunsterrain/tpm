import { TextLinkButton } from "../../../shared/ui/TextLinkButton.jsx";
import { Trans } from "@lingui/react";
import { LOW_RECOVERY_CODES_THRESHOLD } from "../../authentication/MfaVerificationForm.jsx";
import { TermLabel } from "../ui/TermLabel.jsx";
import { TermValue } from "../ui/TermValue.jsx";
import { RecoveryCodesRow } from "../AccountSecuritySectionContentElements.jsx";

/** How many recovery codes are left, and the button for a new set. */
export function RecoveryCodesStatusRow({
  hasRecoveryCodes,
  remaining,
  recoveryCodeTotal,
  isRunningLow,
  disabled,
  onRequestNewCodes,
}) {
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
            <span
              data-element-id="user-security-low-codes-warning"
              className="text-amber-700 dark:text-amber-400"
            >
              <Trans
                id="nX4FfC"
                /* {remaining} of {total} left. Running low. */ values={{
                  remaining,
                  total: recoveryCodeTotal,
                }}
              />
            </span>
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
        className="-my-2.5 py-2.5"
        disabled={disabled}
        onClick={onRequestNewCodes}
      >
        <Trans id="xMp41t" /* Get new codes */ />
      </TextLinkButton>
    </RecoveryCodesRow>
  );
}
