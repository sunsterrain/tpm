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
import { Column2, Column4 } from "../components/layout/Column.jsx";
import { CloudStorageLimitBackButton } from "../components/buttons/CloudStorageLimitBackButton.jsx";
import { Row3 } from "../components/layout/Row.jsx";
import {
  MutedCaptionParagraph,
  MutedSmallParagraph,
} from "../components/text/Muted.jsx";
import { CloudStorageLimitReviewUsageButton } from "../components/buttons/CloudStorageLimitReviewUsageButton.jsx";
import { CloudStorageLimitDontShowAgainCheckbox } from "../components/forms/CloudStorageLimitDontShowAgainCheckbox.jsx";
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
        <Column4>
          <CloudStorageLimitBackButton onClick={() => setWide3(false)}>
            <ChevronLeftIcon className="w-4 h-4" />
            <Trans id="iH8pgl" />
          </CloudStorageLimitBackButton>
          <CloudStorageTitleButtonView showExpandControl={false} />
        </Column4>
      ) : (
        <Column4>
          <Row3>
            <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
              <WarningTriangleIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                <Trans id="V85c42" />
              </h2>
              <MutedSmallParagraph>
                <Trans
                  id="y-ZPDQ"
                  values={{
                    attachmentName: name,
                    0: formatBytes(size),
                  }}
                />
              </MutedSmallParagraph>
            </div>
          </Row3>
          {syncStats ? (
            <div className="p-3 bg-slate-50 dark:bg-white/5 rounded-xl">
              <Column2>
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
                  <CloudStorageLimitReviewUsageButton
                    onClick={() => {
                      setOpen();
                      onReviewStorage?.();
                    }}
                  >
                    <Trans id="Mpk0a0" />
                  </CloudStorageLimitReviewUsageButton>
                </div>
                {syncStats.storageBreakdown ? (
                  <StorageBreakdownLimitUsageBytesView
                    storageBreakdown={syncStats.storageBreakdown}
                    limitUsageBytes={syncStats.limitUsageBytes}
                    syncLoading={syncLoading}
                  />
                ) : null}
              </Column2>
            </div>
          ) : null}
          <MutedCaptionParagraph>
            <Trans id="nUMYma" />
          </MutedCaptionParagraph>
          <Column2>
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
          </Column2>
          <label className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 cursor-pointer w-fit">
            <CloudStorageLimitDontShowAgainCheckbox
              type="checkbox"
              checked={dontShowStorageLimitPopup}
              onChange={(event) =>
                setDontShowStorageLimitPopup(event.target.checked)
              }
            />
            <Trans id="ymq9qt" />
          </label>
        </Column4>
      )}
    </AppDialog>
  );
}
