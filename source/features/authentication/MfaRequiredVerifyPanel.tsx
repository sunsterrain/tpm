import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { MfaProofFields } from "../account/MfaProofFields.tsx";
import { useLingui, Trans } from "@lingui/react";

import { MfaShieldIcon } from "./ui/MfaShieldIcon.tsx";
import { WrappingDialogTitle } from "./ui/WrappingDialogTitle.tsx";

import type { Dispatch, ReactNode, SetStateAction } from "react";

interface MfaRequiredVerifyPanelProps {
  heading: ReactNode;
  workspaceLabel: string;
  activeMethod: string;
  hasLoadedStatus: boolean;
  hasAuthenticator: boolean;
  canUsePasskey: boolean;
  passkeysSupported: boolean;
  passkeyIsOnAnotherDevice: boolean;
  onMethodChange: Dispatch<SetStateAction<string | null>>;
  onVerify: (body: { method: string; credential: any } | undefined) => Promise<void>;
  isLoading: boolean;
  error: ReactNode;
  logOutRow: ReactNode;
}

/** Asks for a passkey, an authenticator code or a recovery code before the app opens. */
export function MfaRequiredVerifyPanel({
  heading,
  workspaceLabel,
  activeMethod,
  hasLoadedStatus,
  hasAuthenticator,
  canUsePasskey,
  passkeysSupported,
  passkeyIsOnAnotherDevice,
  onMethodChange,
  onVerify,
  isLoading,
  error,
  logOutRow,
}: MfaRequiredVerifyPanelProps) {
  const { _: translate } = useLingui();
  return (
    <div data-element-id="mfa-required-verify-panel">
      <MfaShieldIcon aria-hidden="true" />
      <WrappingDialogTitle as="h2">{heading}</WrappingDialogTitle>
      <p className="mb-4 mt-1 text-sm text-slate-600 dark:text-slate-400">
        {hasLoadedStatus ? (
          activeMethod === "passkey" ? (
            <Trans id="Use your passkey to continue." />
          ) : activeMethod === "recovery_code" ? (
            <Trans id="Enter one of your recovery codes to continue." />
          ) : (
            <Trans id="Enter the 6-digit code from your authenticator app to continue." />
          )
        ) : null}
      </p>
      {hasLoadedStatus ? (
        <MfaProofFields
          data-element-id="mfa-required-verify-form"
          submitLabel={translate("Continue")}
          showHelp={false}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskey}
          onMethodChange={onMethodChange}
          fullWidthSubmit={true}
          onSubmit={onVerify}
          loading={isLoading}
          error={error}
        />
      ) : (
        <div
          role="status"
          aria-label={translate("Loading")}
          className="flex items-center justify-center min-h-[8rem]"
        >
          <LoadingSpinner />
        </div>
      )}
      {passkeyIsOnAnotherDevice ? (
        <p
          data-element-id="mfa-required-passkey-elsewhere-note"
          className="mt-4 text-sm text-slate-600 dark:text-slate-400"
        >
          {passkeysSupported ? (
            <Trans
              id="Your passkey doesn't work here. Open {workspaceLabel} at the web address where you added it, or enter a recovery code."
              values={{
                workspaceLabel,
              }}
            />
          ) : (
            <Trans
              id="Passkeys don't work in this browser or app. Open {workspaceLabel} in Chrome, Safari, Edge or Firefox, or enter a recovery code."
              values={{
                workspaceLabel,
              }}
            />
          )}
        </p>
      ) : null}
      {hasLoadedStatus && activeMethod === "recovery_code" ? (
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-4 border-t border-slate-200 pt-4 dark:border-white/10">
          <Trans
            id="If you've lost your recovery codes too, ask an admin of {workspaceLabel} to reset your 2FA."
            values={{
              workspaceLabel,
            }}
          />
        </p>
      ) : null}
      {logOutRow}
    </div>
  );
}
