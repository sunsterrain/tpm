import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { Trans } from "@lingui/react";
import { InitialSync } from "./InitialSync.tsx";

import type { MouseEvent } from "react";

interface FirstSyncDialogProps {
  open: boolean;
  onClose: () => any;
  onPutToBackground: (event: MouseEvent<any>) => void;
}

export function FirstSyncDialog({ open, onClose, onPutToBackground }: FirstSyncDialogProps) {
  const { syncStatus } = useSession();
  return (
    <AppDialog
      data-element-id="first-sync-dialog"
      open={open}
      setOpen={onClose}
      size="lg"
      showCloseButton={false}
      padding={false}
    >
      <div className="px-6 py-8 sm:px-8 sm:py-10" data-element-id="first-sync-popup">
        <InitialSync
          active={open}
          footer={
            syncStatus === "error" ? (
              <ThemedButton
                data-element-id="first-sync-close-button"
                theme="light-slate"
                className="w-full mt-3"
                onClick={onClose}
              >
                <Trans id="Close" />
              </ThemedButton>
            ) : (
              <div className="mt-8 border-t border-gray-100 pt-5 text-center dark:border-gray-800">
                <ThemedButton
                  icon={<ArrowDownIcon />}
                  data-element-id="first-sync-background-button"
                  theme="light-slate"
                  className="w-full"
                  onClick={onPutToBackground}
                >
                  <Trans id="Put to background" />
                </ThemedButton>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  <Trans id="Sync will continue but you can start using the app right away." />
                </p>
              </div>
            )
          }
        />
      </div>
    </AppDialog>
  );
}
