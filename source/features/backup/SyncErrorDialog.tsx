import { useLastDismissedSyncErrorAt } from "./syncPreferences.ts";
import { DateTimeFormatting } from "../../i18n/DateTimeFormatting.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";

export function SyncErrorDialog({ onOpenSync }: { onOpenSync: () => void }) {
  const { i18n, _: translate } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const [lastDismissedSyncErrorAt, setLastDismissedSyncErrorAt] = useLastDismissedSyncErrorAt("");
  const { syncDetails, syncStats } = useSession();
  useEffect(() => {
    const lastSyncAt = syncStats?.lastSyncAt;
    const pendingChangesCount = syncDetails?.pendingChangesCount;
    if (lastSyncAt && pendingChangesCount) {
      const date: any = new Date(lastSyncAt);
      const minutesSinceError = ((new Date() as any) - date) / 1000 / 60;
      const hoursSinceDismissed =
        ((new Date() as any) - (new Date(lastDismissedSyncErrorAt) as any)) / 1000 / 60 / 60;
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
    : translate("(never)");
  return (
    <AppDialog
      data-element-id="sync-error-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
    >
      <h2 className="text-center text-xl font-semibold">
        <span className="me-1">⚠️</span>
        <span>
          <Trans id="You have unsynced changes" />
        </span>
      </h2>
      <div className="mt-4">
        <Trans
          id="You have <0>{0} changes</0> that have not been synced to the cloud. Your last sync was {lastSyncTime} (<1>{1}</1>)."
          values={{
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
      </div>
      <div className="flex items-center justify-center gap-2 mt-4">
        <ActionButton
          data-element-id="sync-error-open-sync-button"
          onClick={() => {
            dismissSyncError();
            setTimeout(() => {
              onOpenSync();
            }, 300);
          }}
          className="gap-2"
          padding="cozy"
        >
          <span>
            <Trans id={"Open Backup & Sync"} />
          </span>
        </ActionButton>
        <LinkButton
          data-element-id="sync-error-dismiss-button"
          onClick={dismissSyncError}
          className="px-3 py-2"
        >
          <span>
            <Trans id="Remind me later" />
          </span>
        </LinkButton>
      </div>
    </AppDialog>
  );
}
