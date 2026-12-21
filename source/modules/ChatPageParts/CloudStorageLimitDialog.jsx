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
    c = () => {
      setData(null);
      setWide3(false);
    },
    u = data?.exceededAttachment,
    m = u?.metadata?.size || 0,
    x =
      u?.metadata?.name ||
      i18n._({
        id: "J2eKUI",
      });
  return (
    <AppDialog
      data-element-id="cloud-storage-limit-dialog"
      open={!!data && !dontShowStorageLimitPopup}
      setOpen={c}
      wide={!wide3}
      wide3={wide3}
      showCloseButton={false}
    >
      {wide3 ? (
        <div className="flex flex-col gap-4">
          <button
            data-element-id="cloud-storage-limit-back-button"
            onClick={() => setWide3(false)}
            className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white w-fit"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            <Trans id="iH8pgl" />
          </button>
          <CloudStorageTitleButtonView showExpandControl={false} />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
              <WarningTriangleIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                <Trans id="V85c42" />
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                <Trans
                  id="y-ZPDQ"
                  values={{
                    attachmentName: x,
                    0: formatBytes(m),
                  }}
                />
              </p>
            </div>
          </div>
          {syncStats ? (
            <div className="p-3 bg-slate-50 dark:bg-white/5 rounded-xl">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-300">
                    {formatBytes(syncStats.totalUsageBytes)}
                    {" /"}{" "}
                    {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER
                      ? i18n._({
                          id: "NIuIk1",
                        })
                      : formatBytes(syncStats.limitUsageBytes)}
                  </span>
                  <button
                    data-element-id="cloud-storage-limit-review-usage-button"
                    onClick={() => {
                      c();
                      onReviewStorage?.();
                    }}
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <Trans id="Mpk0a0" />
                  </button>
                </div>
                {syncStats.storageBreakdown ? (
                  <StorageBreakdownLimitUsageBytesView
                    storageBreakdown={syncStats.storageBreakdown}
                    limitUsageBytes={syncStats.limitUsageBytes}
                    syncLoading={syncLoading}
                  />
                ) : null}
              </div>
            </div>
          ) : null}
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <Trans id="nUMYma" />
          </p>
          <div className="flex flex-col gap-2">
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
                c();
                onContinueWithoutSync?.();
              }}
            >
              <Trans id="6wtQ9G" />
            </ThemedButton>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 cursor-pointer w-fit">
            <input
              data-element-id="cloud-storage-limit-dont-show-again-checkbox"
              type="checkbox"
              checked={dontShowStorageLimitPopup}
              onChange={(e) => setDontShowStorageLimitPopup(e.target.checked)}
              className="rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500"
            />
            <Trans id="ymq9qt" />
          </label>
        </div>
      )}
    </AppDialog>
  );
}
