import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WidthHeightView3 } from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useSession } from "../Session.jsx";
import { Trans } from "@lingui/react";
import { InitialSync } from "./InitialSync.jsx";
import { Text } from "../components/ui/Text.jsx";
export function FirstSyncDialogView({ open, onClose, onPutToBackground }) {
  let { syncStatus } = useSession();
  return (
    <AppDialog
      data-element-id="first-sync-dialog"
      open={open}
      setOpen={onClose}
      wide={true}
      showCloseButton={false}
      padding={false}
    >
      <div
        data-element-id="first-sync-popup"
        className="px-6 py-8 sm:px-8 sm:py-10"
      >
        <InitialSync
          active={open}
          footer={
            "error" === syncStatus ? (
              <ThemedButton
                data-element-id="first-sync-close-button"
                theme="light-slate"
                className="mt-3 w-full"
                onClick={onClose}
              >
                <Trans id="yz7wBu" />
              </ThemedButton>
            ) : (
              <div className="mt-8 border-t border-gray-100 pt-5 text-center dark:border-gray-800">
                <ThemedButton
                  data-element-id="first-sync-background-button"
                  theme="light-slate"
                  className="w-full"
                  onClick={onPutToBackground}
                >
                  <WidthHeightView3 />
                  <span>
                    <Trans id="4bZkAM" />
                  </span>
                </ThemedButton>
                <Text as="p" tone="grayMuted" scale="xs" className="mt-2">
                  <Trans id="OafbM3" />
                </Text>
              </div>
            )
          }
        />
      </div>
    </AppDialog>
  );
}
