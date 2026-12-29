import { DialogSectionHeading } from "../../../shared/ui/DialogSectionHeading.tsx";
import { Trans, useLingui } from "@lingui/react";
import { UserSecurityPasskeyNameForm } from "../UserSecurityPasskeyNameForm.tsx";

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
      <div className="space-y-0.5 mb-4">
        <DialogSectionHeading>
          <Trans id="Rename passkey" />
        </DialogSectionHeading>
      </div>
      <UserSecurityPasskeyNameForm
        initialName={name}
        submitLabel={translate("Save name")}
        cancelLabel={translate("Cancel")}
        readOnly={loading}
        error={error}
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    </div>
  );
}
