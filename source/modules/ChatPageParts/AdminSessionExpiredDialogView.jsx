import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { OrganizationLogin } from "./OrganizationLogin.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function AdminSessionExpiredDialogView({ open, setOpen, email }) {
  let serverHostConfig = useServerHostConfig(),
    { logout } = useHostedUser();
  return (
    <AppDialog
      data-element-id="admin-session-expired-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      wide={true}
    >
      <Text as="h2" layout="center" scale="xl" weight="semibold" mb="4">
        <Trans id="pFx4po" />
      </Text>
      <Stack className="max-w-xl" mx="auto" textAlign="center" textSize="sm">
        <Stack my="4" className="text-gray-500" space="2">
          <div>
            <Trans
              id="7d8atd"
              values={{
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
                  id: "Zm8yYe",
                }),
              )
            ) {
              event.target.setAttribute("disabled", "true");
              logout();
            }
          }}
        >
          <span>
            <Trans id="hOoqkh" />
          </span>
        </ThemedButton>
      </Stack>
    </AppDialog>
  );
}
