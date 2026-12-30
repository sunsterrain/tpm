import { DialogSectionHeading } from "../../shared/ui/DialogSectionHeading.tsx";
import { Trans, useLingui } from "@lingui/react";

import { MfaProofFields } from "../account/MfaProofFields.tsx";

import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.tsx";
import { DialogButtonRow } from "../../shared/ui/layout/DialogButtonRow.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { UserSecurityPasskeyNameForm } from "../account/UserSecurityPasskeyNameForm.tsx";
import { detectBrowserName } from "./MfaVerificationForm.tsx";
import type { MouseEvent, ReactNode } from "react";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface MfaProofStepTitleProps {
  proofStep: string;
  isFirstFactor: boolean;
  domain: any;
}

function MfaProofStepTitle({ proofStep, isFirstFactor, domain }: MfaProofStepTitleProps) {
  if (proofStep === "name" && isFirstFactor && domain)
    return (
      <Trans
        id="Name this passkey to turn on 2FA. It works only at {domain}. To log in in the desktop app or at another address, add an authenticator app too, in Security."
        values={{
          domain,
        }}
      />
    );
  if (proofStep === "name") return <Trans id="Name this passkey to finish adding it." />;
  if (proofStep === "code") return <Trans id="Confirm it's you before you add a passkey." />;
  return (
    <Trans id="Your browser will ask for your fingerprint, face, screen lock or a security key." />
  );
}

interface AddPasskeyPanelProps {
  inDialog: boolean;
  proofStep: string;
  isFirstFactor: boolean;
  domain: any;
  hasAuthenticator: boolean;
  canUsePasskeyProof: boolean;
  handleSubmit: any;
  onCancel: (event: MouseEvent<any>) => void;
  loading: boolean;
  error: ReactNode;
  savePasskeyName: (value: { name: string }) => void;
}

export function AddPasskeyPanel({
  inDialog,
  proofStep,
  isFirstFactor,
  domain,
  hasAuthenticator,
  canUsePasskeyProof,
  handleSubmit,
  onCancel,
  loading,
  error,
  savePasskeyName,
}: AddPasskeyPanelProps) {
  const { _: translate } = useLingui();
  return (
    <div data-element-id="user-security-add-passkey-panel">
      <div className="space-y-0.5 mb-5">
        <DialogSectionHeading inDialog={inDialog}>
          {proofStep === "name" ? (
            <Trans id="Name your passkey" />
          ) : isFirstFactor ? (
            <Trans id="Set up a passkey" />
          ) : (
            <Trans id="Add a passkey" />
          )}
        </DialogSectionHeading>
        <HelpText>
          <MfaProofStepTitle proofStep={proofStep} isFirstFactor={isFirstFactor} domain={domain} />
        </HelpText>
      </div>
      {proofStep === "code" ? (
        <MfaProofFields
          data-element-id="user-security-add-passkey-code-form"
          submitLabel={translate("Continue")}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskeyProof}
          onSubmit={handleSubmit}
          onCancel={onCancel}
          loading={loading}
          error={error}
        />
      ) : null}
      {proofStep === "intro" || proofStep === "prompt" ? (
        <div className="flex flex-col gap-3">
          {error ? (
            <WarningAlert tone="error">
              <div className="min-w-0 flex-1">{error}</div>
            </WarningAlert>
          ) : null}
          <DialogButtonRow>
            <ThemedButton
              data-element-id="user-security-add-passkey-cancel-button"
              theme="light-slate"
              disabled={loading}
              onClick={onCancel}
            >
              <Trans id="Cancel" />
            </ThemedButton>
            <ThemedButton
              data-element-id="user-security-add-passkey-continue-button"
              disabled={loading}
              onClick={() => handleSubmit()}
            >
              {loading ? <LoadingSpinner /> : null}
              {error ? <Trans id="Try again" /> : <Trans id="Continue" />}
            </ThemedButton>
          </DialogButtonRow>
        </div>
      ) : null}
      {proofStep === "name" ? (
        <UserSecurityPasskeyNameForm
          initialName={detectBrowserName()}
          submitLabel={isFirstFactor ? translate("Turn on 2FA") : translate("Save passkey")}
          cancelLabel={translate("Cancel")}
          onCancel={onCancel}
          readOnly={loading}
          error={error}
          onSubmit={savePasskeyName}
        />
      ) : null}
    </div>
  );
}
