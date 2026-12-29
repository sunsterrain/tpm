import { Stack } from "../../shared/ui/Stack.tsx";
import { DialogSectionHeading } from "../../shared/ui/DialogSectionHeading.tsx";
import { Trans, useLingui } from "@lingui/react";
import { MutedText } from "../../shared/ui/MutedText.tsx";

import { MfaProofFields } from "../account/MfaProofFields.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.tsx";
import { DialogButtonRow } from "../../shared/ui/layout/DialogButtonRow.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { UserSecurityPasskeyNameForm } from "../account/UserSecurityPasskeyNameForm.tsx";
import { detectBrowserName } from "./MfaVerificationForm.tsx";
import type { MouseEvent, ReactNode } from "react";

interface MfaProofStepTitleProps {
  proofStep: string;
  isFirstFactor: boolean;
  domain: any;
}

function MfaProofStepTitle({ proofStep, isFirstFactor, domain }: MfaProofStepTitleProps) {
  if (proofStep === "name" && isFirstFactor && domain)
    return (
      <Trans
        id="MYXSnN"
        /* Name this passkey to turn on 2FA. It works only at {domain}. To log in in the desktop app... */ values={{
          domain,
        }}
      />
    );
  if (proofStep === "name")
    return <Trans id="HLyVK-" /* Name this passkey to finish adding it. */ />;
  if (proofStep === "code")
    return <Trans id="O_6Ru0" /* Confirm it's you before you add a passkey. */ />;
  return (
    <Trans
      id="T0RvWL" /* Your browser will ask for your fingerprint, face, screen lock or a security key. */
    />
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
  const { _ } = useLingui();
  return (
    <div data-element-id="user-security-add-passkey-panel">
      <Stack space="0.5" mb="5">
        <DialogSectionHeading inDialog={inDialog}>
          {proofStep === "name" ? (
            <Trans id="uc0BGW" /* Name your passkey */ />
          ) : isFirstFactor ? (
            <Trans id="ATqnD6" /* Set up a passkey */ />
          ) : (
            <Trans id="Oa4IM-" /* Add a passkey */ />
          )}
        </DialogSectionHeading>
        <MutedText as="p">
          <MfaProofStepTitle proofStep={proofStep} isFirstFactor={isFirstFactor} domain={domain} />
        </MutedText>
      </Stack>
      {proofStep === "code" ? (
        <MfaProofFields
          data-element-id="user-security-add-passkey-code-form"
          submitLabel={_({
            id: "xGVfLh" /* Continue */,
          })}
          hasAuthenticator={hasAuthenticator}
          canUsePasskey={canUsePasskeyProof}
          onSubmit={handleSubmit}
          onCancel={onCancel}
          loading={loading}
          error={error}
        />
      ) : null}
      {proofStep === "intro" || proofStep === "prompt" ? (
        <Column gap="3">
          {error ? (
            <WarningAlert tone="error">
              <Stack minZero grow>
                {error}
              </Stack>
            </WarningAlert>
          ) : null}
          <DialogButtonRow>
            <ThemedButton
              data-element-id="user-security-add-passkey-cancel-button"
              theme="light-slate"
              disabled={loading}
              onClick={onCancel}
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="user-security-add-passkey-continue-button"
              disabled={loading}
              onClick={() => handleSubmit()}
            >
              {loading ? <LoadingSpinner /> : null}
              {error ? <Trans id="KDw4GX" /* Try again */ /> : <Trans id="xGVfLh" /* Continue */ />}
            </ThemedButton>
          </DialogButtonRow>
        </Column>
      ) : null}
      {proofStep === "name" ? (
        <UserSecurityPasskeyNameForm
          initialName={detectBrowserName()}
          submitLabel={
            isFirstFactor
              ? _({
                  id: "Mdgmj2" /* Turn on 2FA */,
                })
              : _({
                  id: "lI4Rqk" /* Save passkey */,
                })
          }
          cancelLabel={_({
            id: "dEgA5A" /* Cancel */,
          })}
          onCancel={onCancel}
          readOnly={loading}
          error={error}
          onSubmit={savePasskeyName}
        />
      ) : null}
    </div>
  );
}
