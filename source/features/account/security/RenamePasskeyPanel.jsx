import { DialogSectionHeading } from "../../../shared/ui/DialogSectionHeading.jsx";
import { Trans } from "@lingui/react";
import { UserSecurityPasskeyNameForm } from "../UserSecurityPasskeyNameForm.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { useLingui } from "@lingui/react";

/** Gives a passkey another name. */
export function RenamePasskeyPanel({ name, loading, error, onSubmit, onCancel }) {
  const { _: translate } = useLingui();
  return (
    <div data-element-id="user-security-rename-passkey-panel">
      <Stack space="0.5" mb="4">
        <DialogSectionHeading>
          <Trans id="0pUIUu" /* Rename passkey */ />
        </DialogSectionHeading>
      </Stack>
      <UserSecurityPasskeyNameForm
        initialName={name}
        submitLabel={translate({
          id: "Acf6vF" /* Save name */,
        })}
        cancelLabel={translate({
          id: "dEgA5A" /* Cancel */,
        })}
        readOnly={loading}
        error={error}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    </div>
  );
}
