import { FormTitle } from "../../shared/ui/FormTitle.tsx";
import { Trans } from "@lingui/react";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface LowRecoveryCodesPanelProps {
  recoveryCodesRemaining: any;
  isRunningLowOnRecoveryCodes: boolean;
  isVerifying: boolean;
  verifySecondFactor: (value: { getNewCodes: boolean }) => void;
}

export function LowRecoveryCodesPanel({
  recoveryCodesRemaining,
  isRunningLowOnRecoveryCodes,
  isVerifying,
  verifySecondFactor,
}: LowRecoveryCodesPanelProps) {
  return (
    <div data-element-id="login-mfa-low-codes-panel" className="my-4">
      <FormTitle>
        {recoveryCodesRemaining === 0 ? (
          <Trans id="You have no recovery codes left" />
        ) : recoveryCodesRemaining === 1 ? (
          <Trans id="You have 1 recovery code left" />
        ) : (
          <Trans
            id="You have {remaining} recovery codes left"
            values={{
              remaining: recoveryCodesRemaining,
            }}
          />
        )}
      </FormTitle>
      {isRunningLowOnRecoveryCodes ? (
        <HelpText className="mt-1">
          <Trans id="Get new codes so that you always have a way to log in." />
        </HelpText>
      ) : null}
      {isRunningLowOnRecoveryCodes ? (
        <div className="flex flex-col mt-4 gap-2">
          <ThemedButton
            data-element-id="login-mfa-get-new-codes-button"
            className="w-full !text-sm !h-11"
            theme="slate"
            disabled={isVerifying}
            onClick={() =>
              verifySecondFactor({
                getNewCodes: true,
              })
            }
          >
            {isVerifying ? <LoadingSpinner /> : null}
            <Trans id="Get new codes" />
          </ThemedButton>
          <ThemedButton
            data-element-id="login-mfa-skip-new-codes-button"
            className="w-full !text-sm !h-11"
            theme="transparent"
            disabled={isVerifying}
            onClick={() =>
              verifySecondFactor({
                getNewCodes: false,
              })
            }
          >
            <Trans id="Not now" />
          </ThemedButton>
        </div>
      ) : (
        <ThemedButton
          data-element-id="login-mfa-continue-button"
          className="w-full !text-sm !h-11 mt-4"
          theme="slate"
          disabled={isVerifying}
          onClick={() =>
            verifySecondFactor({
              getNewCodes: false,
            })
          }
        >
          {isVerifying ? <LoadingSpinner /> : null}
          <Trans id="Continue" />
        </ThemedButton>
      )}
    </div>
  );
}
