import { DialogSectionHeading } from "../../../shared/ui/DialogSectionHeading.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { Trans, useLingui } from "@lingui/react";
import { MfaProofFields } from "../MfaProofFields.tsx";

import type { MouseEvent, ReactNode } from "react";
import { Notice } from "../../../shared/ui/Notice.tsx";
import { HelpText } from "../../../shared/ui/HelpText.tsx";

interface VerifyIdentityPanelProps {
  isRequestingCodes: boolean;
  canSkipProof: boolean;
  isReady: boolean;
  hasAuthenticator: boolean;
  canUsePasskey: boolean;
  canUsePasskeysHere: boolean;
  passkeyDomains: string;
  proofKey: string;
  loading: boolean;
  error: ReactNode;
  onSubmit: (mfaProof: { confirmRotation: boolean }) => void;
  onCancel: (event: MouseEvent<any>) => void;
}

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
}: VerifyIdentityPanelProps) {
  const { _: translate } = useLingui();
  return (
    <div data-element-id="user-security-verify-panel">
      <div className="space-y-0.5 mb-4">
        <DialogSectionHeading>
          {isRequestingCodes ? (
            <Trans id="Get new codes" />
          ) : (
            <Trans id="Turn off two-factor authentication?" />
          )}
        </DialogSectionHeading>
        <HelpText>
          {isRequestingCodes ? (
            <Trans id="Your current recovery codes stop working as soon as you get new ones." />
          ) : (
            <Trans id="TypingMind will stop asking for a second step when you log in. Your two-factor methods and recovery codes for this workspace will stop working." />
          )}
        </HelpText>
      </div>
      {isRequestingCodes && canSkipProof ? (
        <div className="flex flex-wrap justify-end gap-3">
          {error ? (
            <Notice tone="error" role="alert" className="w-full">
              {error}
            </Notice>
          ) : null}
          <ThemedButton
            data-element-id="user-security-new-codes-cancel-button"
            theme="light-slate"
            disabled={loading}
            onClick={onCancel}
          >
            <Trans id="Cancel" />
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
            <Trans id="Get new codes" />
          </ThemedButton>
        </div>
      ) : (
        <MfaProofFields
          data-element-id="user-security-verify-form"
          submitLabel={isRequestingCodes ? translate("Get new codes") : translate("Turn off 2FA")}
          submitTheme={isRequestingCodes ? "blue" : "red"}
          onSubmit={onSubmit}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskey}
          unavailableMessage={
            canUsePasskeysHere
              ? translate(
                  "Your passkey doesn't work at this web address. To turn off 2FA, open your workspace at {passkeyDomains}.",
                  {
                    passkeyDomains,
                  },
                )
              : translate(
                  "Passkeys don't work in this browser or app. To turn off 2FA, open your workspace at {passkeyDomains} in Chrome, Safari, Edge or Firefox.",
                  {
                    passkeyDomains,
                  },
                )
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
