import { useLastDismissedSyncErrorAt } from "../ChatPage.jsx";
import { DateTimeFormatting } from "../i18n/DateTimeFormatting.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useSession } from "../Session.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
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
      <Text as="h2" scale="xl" weight="semibold" layout="center">
        <span className="me-1">⚠️</span>
        <span>
          <Trans id="O7hKeS" />
        </span>
      </Text>
      <div className="mt-4">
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
      </div>
      <Stack
        layout="row"
        align="center"
        justify="center"
        gap="2"
        className="mt-4"
      >
        <Button
          data-element-id="sync-error-open-sync-button"
          onClick={() => {
            handleClick();
            setTimeout(() => {
              onOpenSync();
            }, 300);
          }}
          variant="primary"
          rounded="md"
          weight="medium"
          layout="inlineRow"
          gap="2"
          focusRing
          scale="sm"
          padding="cozy"
        >
          <span>
            <Trans id="0Zv01M" />
          </span>
        </Button>
        <Button
          data-element-id="sync-error-dismiss-button"
          onClick={handleClick}
          variant="link"
          padding="cozy"
        >
          <span>
            <Trans id="y_AqEB" />
          </span>
        </Button>
      </Stack>
    </AppDialog>
  );
}
