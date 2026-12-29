import { DialogSectionHeading } from "../../../shared/ui/DialogSectionHeading.tsx";
import { Trans } from "@lingui/react";
import { UserSecurityPasskeyNameForm } from "../UserSecurityPasskeyNameForm.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { useLingui } from "@lingui/react";
import type { MouseEvent, ReactNode } from "react";

interface RenamePasskeyPanelProps {
  name: string | RegExp;
  loading: boolean;
  error: ReactNode;
  onSubmit: (value: { name: string }) => void;
  onCancel: (event: MouseEvent<any>) => void;
}

/** Gives a passkey another name. */
export function RenamePasskeyPanel({
  name,
  loading,
  error,
  onSubmit,
  onCancel,
}: RenamePasskeyPanelProps) {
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
