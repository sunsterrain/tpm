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
import { useState } from "react";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
export function CloudStorageLimitDialog({
  data,
  setData,
  onReviewStorage,
  onContinueWithoutSync,
}) {
  const { syncStats, syncLoading } = useSession();
  const [wide, setWide] = useState(false);
  const [dontShowStorageLimitPopup, setDontShowStorageLimitPopup] =
    useDontShowStorageLimitPopup(false);
  const setOpen = () => {
    setData(null);
    setWide(false);
  };
  const exceededAttachment = data?.exceededAttachment;
  const size = exceededAttachment?.metadata?.size || 0;
  const name =
    exceededAttachment?.metadata?.name ||
    i18n._({
      id: "J2eKUI" /* File */,
    });
  return (
    <AppDialog
      data-element-id="cloud-storage-limit-dialog"
      open={!!data && !dontShowStorageLimitPopup}
      setOpen={setOpen}
      wide={!wide}
      wide3={wide}
      showCloseButton={false}
    >
      {wide ? (
        <Column gap="4">
          <button
            data-element-id="cloud-storage-limit-back-button"
            onClick={() => setWide(false)}
            className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white w-fit"
          >
            <ChevronLeftIcon className="w-4 h-4" />
            <Trans id="iH8pgl" /* Back */ />
          </button>
          <CloudStorageTitleButtonView showExpandControl={false} />
        </Column>
      ) : (
        <Column gap="4">
          <Row gap="3">
            <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
              <WarningTriangleIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <Heading scale="base" weight="semibold" tone="strong">
                <Trans id="V85c42" /* Cloud Storage Limit Exceeded */ />
              </Heading>
              <Paragraph scale="sm" tone="soft">
                <Trans
                  id="y-ZPDQ"
                  /* "{attachmentName}" ({0}) exceeds your available storage. */ values={{
                    attachmentName: name,
                    0: formatBytes(size),
                  }}
                />
              </Paragraph>
            </div>
          </Row>
          {syncStats ? (
            <div className="p-3 bg-slate-50 dark:bg-white/5 rounded-xl">
              <Column gap="2">
                <SplitRow textSize="sm">
                  <span className="text-slate-600 dark:text-slate-300">
                    {formatBytes(syncStats.totalUsageBytes)}
                    {" /"}{" "}
                    {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER
                      ? i18n._({
                          id: "NIuIk1" /* Unlimited */,
                        })
                      : formatBytes(syncStats.limitUsageBytes)}
                  </span>
                  <LinkButton
                    data-element-id="cloud-storage-limit-review-usage-button"
                    onClick={() => {
                      setOpen();
                      onReviewStorage?.();
                    }}
                    variant="linkSoft"
                  >
                    <Trans id="Mpk0a0" /* Review usage */ />
                  </LinkButton>
                </SplitRow>
                {syncStats.storageBreakdown ? (
                  <StorageBreakdownLimitUsageBytesView
                    storageBreakdown={syncStats.storageBreakdown}
                    limitUsageBytes={syncStats.limitUsageBytes}
                    syncLoading={syncLoading}
                  />
                ) : null}
              </Column>
            </div>
          ) : null}
          <Paragraph scale="xs" tone="soft">
            <Trans
              id="nUMYma" /* You can continue without sync - the file will only be available on this device. */
            />
          </Paragraph>
          <Column gap="2">
            <ThemedButton
              data-element-id="cloud-storage-limit-upgrade-button"
              theme="blue"
              className="w-full justify-center"
              onClick={() => setWide(true)}
            >
              <Trans id="ftEyTH" /* Upgrade Cloud Storage ($4.17/m) */ />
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
              <Trans id="6wtQ9G" /* Continue Without Cloud Sync */ />
            </ThemedButton>
          </Column>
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
            <Trans id="ymq9qt" /* Don't show this again */ />
          </label>
        </Column>
      )}
    </AppDialog>
  );
}
