import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { Trans } from "@lingui/react";
import { InitialSync } from "./InitialSync.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { MouseEvent } from "react";

function FirstSyncPopupSection(props: StackProps) {
  return <Stack px="6" py="8" pxSm="8" pySm="10" {...props} />;
}

function PutToBackgroundSection(props: StackProps) {
  return (
    <Stack
      mt="8"
      borderTop
      line="grayFaint"
      pt="5"
      textAlign="center"
      extraClassName="dark:border-gray-800"
      {...props}
    />
  );
}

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
                  icon={<ArrowDownIcon />}
                  data-element-id="first-sync-background-button"
                  theme="light-slate"
                  fullWidth
                  onClick={onPutToBackground}
                >
                  <Trans id="4bZkAM" /* Put to background */ />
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
