import { useLastDismissedSyncErrorAt } from "../ChatPage.jsx";
import { DateTimeFormatting } from "../i18n/DateTimeFormatting.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function SyncErrorDialogView({ onOpenSync }) {
  let { i18n, _: s } = useLingui(),
    [a, n] = React.useState(false),
    [lastDismissedSyncErrorAt, setLastDismissedSyncErrorAt] =
      useLastDismissedSyncErrorAt(""),
    { syncDetails, syncStats } = useSession();
  React.useEffect(() => {
    let e = syncStats?.lastSyncAt,
      t = syncDetails?.pendingChangesCount;
    if (e && t) {
      let date = new Date(e),
        s = (new Date() - date) / 1e3 / 60,
        a = (new Date() - new Date(lastDismissedSyncErrorAt)) / 1e3 / 60 / 60;
      s > 60 && a > 24 && n(true);
    }
  }, [syncDetails, syncStats, lastDismissedSyncErrorAt]);
  let d = () => {
      setLastDismissedSyncErrorAt(new Date().toISOString());
      n(false);
    },
    c = syncStats?.lastSyncAt
      ? new Date(syncStats.lastSyncAt).toLocaleString()
      : s({
          id: "eHLI7G",
        });
  return (
    <AppDialog
      data-element-id="sync-error-dialog"
      open={a}
      setOpen={n}
      showCloseButton={false}
    >
      <h2 className="text-center text-xl font-semibold">
        <span className="me-1">⚠️</span>
        <span>
          <Trans id="O7hKeS" />
        </span>
      </h2>
      <div className="mt-4">
        <Trans
          id="CWC32N"
          values={{
            0: syncDetails?.pendingChangesCount,
            lastSyncTime: c,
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
        <button
          data-element-id="sync-error-open-sync-button"
          onClick={() => {
            d();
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
          onClick={d}
          className="px-3 py-2 text-blue-500 hover:underline"
        >
          <span>
            <Trans id="y_AqEB" />
          </span>
        </button>
      </div>
    </AppDialog>
  );
}
