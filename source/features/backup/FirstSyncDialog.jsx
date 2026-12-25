import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useSession } from "../../services/sync/Session.js";
import { Trans } from "@lingui/react";
import { InitialSync } from "./InitialSync.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import {
  FirstSyncPopupSection,
  PutToBackgroundSection,
} from "./FirstSyncDialogElements.jsx";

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
      <FirstSyncPopupSection data-element-id="first-sync-popup">
        <InitialSync
          active={open}
          footer={
            syncStatus === "error" ? (
              <ThemedButton
                data-element-id="first-sync-close-button"
                theme="light-slate"
                fullWidth
                mt="3"
                onClick={onClose}
              >
                <Trans id="yz7wBu" /* Close */ />
              </ThemedButton>
            ) : (
              <PutToBackgroundSection>
                <ThemedButton
                  data-element-id="first-sync-background-button"
                  theme="light-slate"
                  fullWidth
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
              </PutToBackgroundSection>
            )
          }
        />
      </FirstSyncPopupSection>
    </AppDialog>
  );
}
