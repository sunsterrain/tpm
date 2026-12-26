import { Stack } from "../../shared/ui/Stack.jsx";
import { FormTitle } from "../../shared/ui/FormTitle.jsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { MUTED_TEXT_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { Column } from "../../shared/ui/Column.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

export function LowRecoveryCodesPanel({
  recoveryCodesRemaining,
  isRunningLowOnRecoveryCodes,
  isVerifying,
  verifySecondFactor,
}) {
  return (
    <Stack data-element-id="login-mfa-low-codes-panel" my="4">
      <FormTitle>
        {recoveryCodesRemaining === 0 ? (
          <Trans id="DKqNKj" /* You have no recovery codes left */ />
        ) : recoveryCodesRemaining === 1 ? (
          <Trans id="B39-9u" /* You have 1 recovery code left */ />
        ) : (
          <Trans
            id="YNUvKB"
            /* You have {remaining} recovery codes left */ values={{
              remaining: recoveryCodesRemaining,
            }}
          />
        )}
      </FormTitle>
      {isRunningLowOnRecoveryCodes ? (
        <Paragraph mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
          <Trans id="oV0MEr" /* Get new codes so that you always have a way to log in. */ />
        </Paragraph>
      ) : null}
      {isRunningLowOnRecoveryCodes ? (
        <Column mt="4" gap="2">
          <ThemedButton
            data-element-id="login-mfa-get-new-codes-button"
            fullWidth
            text="sm"
            height="11"
            theme="slate"
            disabled={isVerifying}
            onClick={() =>
              verifySecondFactor({
                getNewCodes: true,
              })
            }
          >
            {isVerifying ? <LoadingSpinner /> : null}
            <Trans id="xMp41t" /* Get new codes */ />
          </ThemedButton>
          <ThemedButton
            data-element-id="login-mfa-skip-new-codes-button"
            fullWidth
            text="sm"
            height="11"
            theme="transparent"
            disabled={isVerifying}
            onClick={() =>
              verifySecondFactor({
                getNewCodes: false,
              })
            }
          >
            <Trans id="PBxg_E" /* Not now */ />
          </ThemedButton>
        </Column>
      ) : (
        <ThemedButton
          data-element-id="login-mfa-continue-button"
          fullWidth
          text="sm"
          height="11"
          mt="4"
          theme="slate"
          disabled={isVerifying}
          onClick={() =>
            verifySecondFactor({
              getNewCodes: false,
            })
          }
        >
          {isVerifying ? <LoadingSpinner /> : null}
          <Trans id="xGVfLh" /* Continue */ />
        </ThemedButton>
      )}
    </Stack>
  );
}
