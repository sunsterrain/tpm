import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ArrowDownIcon } from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useSession } from "../Session.jsx";
import { Trans } from "@lingui/react";
import { InitialSync } from "./InitialSync.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
export function FirstSyncDialog({ open, onClose, onPutToBackground }) {
  const { syncStatus } = useSession();
  return (
    <AppDialog
      data-element-id="first-sync-dialog"
      open={open}
      setOpen={onClose}
      wide={true}
      showCloseButton={false}
      padding={false}
    >
      <Stack
        data-element-id="first-sync-popup"
        px="6"
        py="8"
        pxSm="8"
        pySm="10"
      >
        <InitialSync
          active={open}
          footer={
            syncStatus === "error" ? (
              <ThemedButton
                data-element-id="first-sync-close-button"
                theme="light-slate"
                className="mt-3 w-full"
                onClick={onClose}
              >
                <Trans id="yz7wBu" /* Close */ />
              </ThemedButton>
            ) : (
              <Stack
                mt="8"
                borderTop
                className="border-gray-100"
                pt="5"
                textAlign="center"
                extraClassName="dark:border-gray-800"
              >
                <ThemedButton
                  data-element-id="first-sync-background-button"
                  theme="light-slate"
                  className="w-full"
                  onClick={onPutToBackground}
                >
                  <ArrowDownIcon />
                  <span>
                    <Trans id="4bZkAM" /* Put to background */ />
                  </span>
                </ThemedButton>
                <Paragraph mt="2" scale="xs" tone="grayMuted">
                  <Trans
                    id="OafbM3" /* Sync will continue but you can start using the app right away. */
                  />
                </Paragraph>
              </Stack>
            )
          }
        />
      </Stack>
    </AppDialog>
  );
}
