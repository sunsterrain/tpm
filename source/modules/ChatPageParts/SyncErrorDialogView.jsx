import { useLastDismissedSyncErrorAt } from "../ChatPage.jsx";
import { DateTimeFormatting } from "../i18n/DateTimeFormatting.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function SyncErrorDialogView({ onOpenSync }) {
  let { i18n, _: _ } = useLingui(),
    [isOpen, setIsOpen] = React.useState(false),
    [lastDismissedSyncErrorAt, setLastDismissedSyncErrorAt] =
      useLastDismissedSyncErrorAt(""),
    { syncDetails, syncStats } = useSession();
  React.useEffect(() => {
    let lastSyncAt = syncStats?.lastSyncAt,
      pendingChangesCount = syncDetails?.pendingChangesCount;
    if (lastSyncAt && pendingChangesCount) {
      let date = new Date(lastSyncAt),
        amount = (new Date() - date) / 1e3 / 60,
        amount2 =
          (new Date() - new Date(lastDismissedSyncErrorAt)) / 1e3 / 60 / 60;
      amount > 60 && amount2 > 24 && setIsOpen(true);
    }
  }, [syncDetails, syncStats, lastDismissedSyncErrorAt]);
  let handleClick = () => {
      setLastDismissedSyncErrorAt(new Date().toISOString());
      setIsOpen(false);
    },
    value = syncStats?.lastSyncAt
      ? new Date(syncStats.lastSyncAt).toLocaleString()
      : _({
          id: "eHLI7G",
        });
  return (
    <AppDialog
      data-element-id="sync-error-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
    >
      <Text as="h2" layout="center" scale="xl" weight="semibold">
        <span className="me-1">⚠️</span>
        <span>
          <Trans id="O7hKeS" />
        </span>
      </Text>
      <Stack mt="4">
        <Trans
          id="CWC32N"
          values={{
            0: syncDetails?.pendingChangesCount,
            lastSyncTime: value,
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
      <Stack layout="row" align="center" justify="center" gap="2" mt="4">
        <button
          data-element-id="sync-error-open-sync-button"
          onClick={() => {
            handleClick();
            setTimeout(() => {
              onOpenSync();
            }, 300);
          }}
          className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
        >
          <span>
            <Trans id="0Zv01M" />
          </span>
        </button>
        <button
          data-element-id="sync-error-dismiss-button"
          onClick={handleClick}
          className="px-3 py-2 text-blue-500 hover:underline"
        >
          <span>
            <Trans id="y_AqEB" />
          </span>
        </button>
      </Stack>
    </AppDialog>
  );
}
