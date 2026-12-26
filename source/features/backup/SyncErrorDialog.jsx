import { Text } from "../../shared/ui/Text.jsx";
import { useLastDismissedSyncErrorAt } from "./syncPreferences.ts";
import { DateTimeFormatting } from "../../i18n/DateTimeFormatting.ts";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";

export function SyncErrorDialog({ onOpenSync }) {
  const { i18n, _ } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const [lastDismissedSyncErrorAt, setLastDismissedSyncErrorAt] = useLastDismissedSyncErrorAt("");
  const { syncDetails, syncStats } = useSession();
  useEffect(() => {
    const lastSyncAt = syncStats?.lastSyncAt;
    const pendingChangesCount = syncDetails?.pendingChangesCount;
    if (lastSyncAt && pendingChangesCount) {
      const date = new Date(lastSyncAt);
      const minutesSinceError = (new Date() - date) / 1000 / 60;
      const hoursSinceDismissed =
        (new Date() - new Date(lastDismissedSyncErrorAt)) / 1000 / 60 / 60;
      if (minutesSinceError > 60 && hoursSinceDismissed > 24) {
        setIsOpen(true);
      }
    }
  }, [syncDetails, syncStats, lastDismissedSyncErrorAt]);
  const dismissSyncError = () => {
    setLastDismissedSyncErrorAt(new Date().toISOString());
    setIsOpen(false);
  };
  const lastSyncTime = syncStats?.lastSyncAt
    ? new Date(syncStats.lastSyncAt).toLocaleString()
    : _({
        id: "eHLI7G" /* (never) */,
      });
  return (
    <AppDialog
      data-element-id="sync-error-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
    >
      <DialogHeading>
        <Text me="1">⚠️</Text>
        <span>
          <Trans id="O7hKeS" /* You have unsynced changes */ />
        </span>
      </DialogHeading>
      <Stack mt="4">
        <Trans
          id="CWC32N"
          /* You have <0>{0} changes</0> that have not been synced to the cloud. Your last sync was {la... */ values={{
            0: syncDetails?.pendingChangesCount,
            lastSyncTime,
            1: DateTimeFormatting(syncStats?.lastSyncAt, {
              locale: i18n.locale,
            }),
          }}
          components={{
            0: <b />,
            1: <b />,
          }}
        />
      </Stack>
      <CenteredRow gap="2" mt="4">
        <ActionButton
          data-element-id="sync-error-open-sync-button"
          onClick={() => {
            dismissSyncError();
            setTimeout(() => {
              onOpenSync();
            }, 300);
          }}
          gap="2"
          padding="cozy"
        >
          <span>
            <Trans id="0Zv01M" /* Open Backup & Sync */ />
          </span>
        </ActionButton>
        <LinkButton
          data-element-id="sync-error-dismiss-button"
          onClick={dismissSyncError}
          padding="cozy"
        >
          <span>
            <Trans id="y_AqEB" /* Remind me later */ />
          </span>
        </LinkButton>
      </CenteredRow>
    </AppDialog>
  );
}
