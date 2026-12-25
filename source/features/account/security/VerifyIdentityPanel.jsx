import { DialogSectionHeading } from "../../../shared/ui/DialogSectionHeading.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ERROR_NOTICE_CLASS } from "../../../shared/ui/AccountFormStyles.js";
import { MutedText } from "../../../shared/ui/MutedText.jsx";
import { Trans } from "@lingui/react";
import { MfaProofCancelButton } from "../MfaProofCancelButton.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { useLingui } from "@lingui/react";

/** Confirms who is asking before new recovery codes are made or 2FA is turned off. */
export function VerifyIdentityPanel({
  isRequestingCodes,
  canSkipProof,
  isReady,
  hasAuthenticator,
  canUsePasskey,
  canUsePasskeysHere,
  passkeyDomains,
  proofKey,
  loading,
  error,
  onSubmit,
  onCancel,
}) {
  const { _: translate } = useLingui();
  return (
    <div data-element-id="user-security-verify-panel">
      <Stack space="0.5" mb="4">
        <DialogSectionHeading>
          {isRequestingCodes ? (
            <Trans id="xMp41t" /* Get new codes */ />
          ) : (
            <Trans id="bHPcbJ" /* Turn off two-factor authentication? */ />
          )}
        </DialogSectionHeading>
        <MutedText as="p">
          {isRequestingCodes ? (
            <Trans
              id="lJI2af" /* Your current recovery codes stop working as soon as you get new ones. */
            />
          ) : (
            <Trans
              id="eMF4JZ" /* TypingMind will stop asking for a second step when you log in. Your two-factor methods and... */
            />
          )}
        </MutedText>
      </Stack>
      {isRequestingCodes && canSkipProof ? (
        <WrappingRow justify="end" gap="3">
          {error ? (
            <Stack role="alert" fullWidth className={joinClassNames(ERROR_NOTICE_CLASS)}>
              {error}
            </Stack>
          ) : null}
          <ThemedButton
            data-element-id="user-security-new-codes-cancel-button"
            theme="light-slate"
            disabled={loading}
            onClick={onCancel}
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ThemedButton>
          <ThemedButton
            data-element-id="user-security-new-codes-confirm-button"
            disabled={loading || !isReady}
            onClick={() =>
              onSubmit({
                confirmRotation: true,
              })
            }
          >
            {loading ? <LoadingSpinner /> : null}
            <Trans id="xMp41t" /* Get new codes */ />
          </ThemedButton>
        </WrappingRow>
      ) : (
        <MfaProofCancelButton
          data-element-id="user-security-verify-form"
          submitLabel={
            isRequestingCodes
              ? translate({
                  id: "xMp41t" /* Get new codes */,
                })
              : translate({
                  id: "hY1AcQ" /* Turn off 2FA */,
                })
          }
          submitTheme={isRequestingCodes ? "blue" : "red"}
          onSubmit={onSubmit}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskey}
          unavailableMessage={
            canUsePasskeysHere
              ? translate({
                  id: "DlIYAK" /* Your passkey doesn't work at this web address. To turn off 2FA, open your workspace at {pa... */,
                  values: {
                    passkeyDomains,
                  },
                })
              : translate({
                  id: "fYHT1Q" /* Passkeys don't work in this browser or app. To turn off 2FA, open your workspace at {passk... */,
                  values: {
                    passkeyDomains,
                  },
                })
          }
          allowRecoveryCode={isRequestingCodes}
          onCancel={onCancel}
          loading={loading}
          disabled={isRequestingCodes && !isReady}
          error={error}
          key={proofKey}
        />
      )}
    </div>
  );
}
