import { Trans } from "@lingui/react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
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
      <DialogHeading scale="lg" mb="4">
        <Trans
          id="BmQS0i"
          /* Login to {workspaceName} */ values={{
            workspaceName: hostConfig?.name,
          }}
        />
      </DialogHeading>
      <OrganizationLogin
        hostConfig={hostConfig}
        onLoggedIn={() => {
          window.location.reload();
        }}
      />
    </AppDialog>
  );
}
