import { Stack } from "../../shared/ui/Stack.jsx";
import { DialogSectionHeading } from "../../shared/ui/DialogSectionHeading.jsx";
import { Trans, useLingui } from "@lingui/react";
import { MutedText } from "../../shared/ui/MutedText.jsx";
import { MfaProofStepTitle } from "./MfaProofStepTitle.jsx";
import { MfaProofFields } from "../account/MfaProofFields.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ERROR_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.ts";
import { DialogButtonRow } from "../../shared/ui/layout/DialogButtonRow.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { UserSecurityPasskeyNameForm } from "../account/UserSecurityPasskeyNameForm.jsx";
import { detectBrowserName } from "./MfaVerificationForm.jsx";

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
}) {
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
            <WarningAlert className={joinClassNames(ERROR_NOTICE_CLASS)}>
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
