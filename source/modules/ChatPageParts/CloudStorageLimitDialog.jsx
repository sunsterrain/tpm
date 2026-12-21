import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { useDontShowStorageLimitPopup } from "../ChatPage.jsx";
import { StorageBreakdownLimitUsageBytesView } from "../Account.jsx";
import { formatBytes } from "../ChatUtilities.jsx";
import { WarningTriangleIcon } from "../Account.jsx";
import { CloudStorageTitleButtonView } from "../Account.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useSession } from "../Session.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function CloudStorageLimitDialog({
  data,
  setData,
  onReviewStorage,
  onContinueWithoutSync,
}) {
  let { syncStats, syncLoading } = useSession(),
    [wide3, setWide3] = React.useState(false),
    [dontShowStorageLimitPopup, setDontShowStorageLimitPopup] =
      useDontShowStorageLimitPopup(false),
    setOpen = () => {
      setData(null);
      setWide3(false);
    },
    exceededAttachment = data?.exceededAttachment,
    size = exceededAttachment?.metadata?.size || 0,
    name =
      exceededAttachment?.metadata?.name ||
      i18n._({
        id: "J2eKUI",
      });
  return (
    <AppDialog
      data-element-id="cloud-storage-limit-dialog"
      open={!!data && !dontShowStorageLimitPopup}
      setOpen={setOpen}
      wide={!wide3}
      wide3={wide3}
      showCloseButton={false}
    >
      {wide3 ? (
        <Stack layout="column" gap="4">
          <button
            data-element-id="cloud-storage-limit-back-button"
            onClick={() => setWide3(false)}
            className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white w-fit"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            <Trans id="iH8pgl" />
          </button>
          <CloudStorageTitleButtonView showExpandControl={false} />
        </Stack>
      ) : (
        <Stack layout="column" gap="4">
          <Stack layout="row" align="center" gap="3">
            <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
              <WarningTriangleIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <Text as="h2" tone="strong" scale="base" weight="semibold">
                <Trans id="V85c42" />
              </Text>
              <Text as="p" tone="soft" scale="sm">
                <Trans
                  id="y-ZPDQ"
                  values={{
                    attachmentName: name,
                    0: formatBytes(size),
                  }}
                />
              </Text>
            </div>
          </Stack>
          {syncStats ? (
            <div className="p-3 bg-slate-50 dark:bg-white/5 rounded-xl">
              <Stack layout="column" gap="2">
                <Stack
                  layout="row"
                  align="center"
                  justify="between"
                  textSize="sm"
                >
                  <span className="text-slate-600 dark:text-slate-300">
                    {formatBytes(syncStats.totalUsageBytes)}
                    {" /"}{" "}
                    {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER
                      ? i18n._({
                          id: "NIuIk1",
                        })
                      : formatBytes(syncStats.limitUsageBytes)}
                  </span>
                  <Button
                    data-element-id="cloud-storage-limit-review-usage-button"
                    onClick={() => {
                      setOpen();
                      onReviewStorage?.();
                    }}
                    variant="linkSoft"
                  >
                    <Trans id="Mpk0a0" />
                  </Button>
                </Stack>
                {syncStats.storageBreakdown ? (
                  <StorageBreakdownLimitUsageBytesView
                    storageBreakdown={syncStats.storageBreakdown}
                    limitUsageBytes={syncStats.limitUsageBytes}
                    syncLoading={syncLoading}
                  />
                ) : null}
              </Stack>
            </div>
          ) : null}
          <Text as="p" tone="soft" scale="xs">
            <Trans id="nUMYma" />
          </Text>
          <Stack layout="column" gap="2">
            <ThemedButton
              data-element-id="cloud-storage-limit-upgrade-button"
              theme="blue"
              className="w-full justify-center"
              onClick={() => setWide3(true)}
            >
              <Trans id="ftEyTH" />
            </ThemedButton>
            <ThemedButton
              data-element-id="cloud-storage-limit-continue-without-sync-button"
              theme="transparent"
              className="w-full justify-center"
              onClick={() => {
                setOpen();
                onContinueWithoutSync?.();
              }}
            >
              <Trans id="6wtQ9G" />
            </ThemedButton>
          </Stack>
          <label className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 cursor-pointer w-fit">
            <input
              data-element-id="cloud-storage-limit-dont-show-again-checkbox"
              type="checkbox"
              checked={dontShowStorageLimitPopup}
              onChange={(event) =>
                setDontShowStorageLimitPopup(event.target.checked)
              }
              className="rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500"
            />
            <Trans id="ymq9qt" />
          </label>
        </Stack>
      )}
    </AppDialog>
  );
}
