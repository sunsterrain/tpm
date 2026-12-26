import { Trans } from "@lingui/react";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { OrganizationLogin } from "../organization/OrganizationLogin.jsx";

export function OrganizationLoginDialog({ open, setOpen, hostConfig }) {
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
