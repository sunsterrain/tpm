import { Trans } from "@lingui/react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";

import { OrganizationLogin } from "../organization/OrganizationLogin.tsx";
import type { HostConfig } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface OrganizationLoginDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  hostConfig: HostConfig;
}

export function OrganizationLoginDialog({
  open,
  setOpen,
  hostConfig,
}: OrganizationLoginDialogProps) {
  return (
    <AppDialog
      data-element-id="user-panel-org-login-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <h2 className="text-center text-lg font-semibold mb-4">
        <Trans
          id="Login to {workspaceName}"
          values={{
            workspaceName: hostConfig?.name,
          }}
        />
      </h2>
      <OrganizationLogin
        hostConfig={hostConfig}
        onLoggedIn={() => {
          window.location.reload();
        }}
      />
    </AppDialog>
  );
}
