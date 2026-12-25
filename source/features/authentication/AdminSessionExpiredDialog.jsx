import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useServerHostConfig } from "../../application/ServerHostConfigContext.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { OrganizationLogin } from "../organization/OrganizationLogin.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredDialogText } from "../../shared/ui/layout/CenteredDialogText.jsx";

export function AdminSessionExpiredDialog({ open, setOpen, email }) {
  const serverHostConfig = useServerHostConfig();
  const { logout } = useHostedUser();
  return (
    <AppDialog
      data-element-id="admin-session-expired-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      wide={true}
    >
      <DialogHeading mb="4">
        <Trans id="pFx4po" /* Your session has expired */ />
      </DialogHeading>
      <CenteredDialogText>
        <Stack my="4" tone="captionGray" space="2">
          <div>
            <Trans
              id="7d8atd"
              /* Please login to <0>{email}</0> again to continue. */ values={{
                email,
              }}
              components={{
                0: <b />,
              }}
            />
          </div>
        </Stack>
        <OrganizationLogin
          defaultEmail={email}
          allowChangeEmail={!email}
          hostConfig={serverHostConfig}
          onLoggedIn={() => {
            window.location.reload();
          }}
        />
        <ThemedButton
          data-element-id="admin-session-expired-switch-account-button"
          theme="red"
          onClick={(event) => {
            if (
              window.confirm(
                i18n._({
                  id: "Zm8yYe" /* This will clear all local data on this device. Are you sure you want to use another accoun... */,
                }),
              )
            ) {
              event.target.setAttribute("disabled", "true");
              logout();
            }
          }}
        >
          <span>
            <Trans id="hOoqkh" /* Use another account */ />
          </span>
        </ThemedButton>
      </CenteredDialogText>
    </AppDialog>
  );
}
