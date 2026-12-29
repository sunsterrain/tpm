import { type ComponentProps, useState } from "react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";
import { useDontShowStorageLimitPopup } from "../account/accountPreferences.ts";
import { CloudStoragePlans } from "../account/CloudStoragePlans.tsx";
import { StorageUsageSummary } from "../account/StorageUsageSummary.tsx";
import { SmallWarningTriangleIcon } from "../../shared/icons/SmallWarningTriangleIcon.tsx";
import { formatBytes } from "../../shared/utils/text.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";

function StorageWarningTile(props: ComponentProps<"div">) {
  return (
    <div
      className="h-10 w-10 flex items-center justify-center shrink-0 rounded-full bg-orange-100 dark:bg-orange-900/30"
      {...props}
    />
  );
}

function DontShowThisAgainLabel(props: ComponentProps<"label">) {
  return (
    <label
      className="text-slate-500 dark:text-slate-400 flex items-center gap-2 text-xs w-fit cursor-pointer"
      {...props}
    />
  );
}

interface CloudStorageLimitDialogProps {
  data: any;
  setData: (value: null) => void;
  onReviewStorage: () => void;
  onContinueWithoutSync?: () => void;
}

export function CloudStorageLimitDialog({
  data,
  setData,
  onReviewStorage,
  onContinueWithoutSync,
}: CloudStorageLimitDialogProps) {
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
  const name = exceededAttachment?.metadata?.name || i18n._("File");
  return (
    <AppDialog
      data-element-id="cloud-storage-limit-dialog"
      open={!!data && !dontShowStorageLimitPopup}
      setOpen={setOpen}
      size={wide ? "2xl" : "lg"}
      showCloseButton={false}
    >
      {wide ? (
        <div className="flex flex-col gap-4">
          <Button
            className="flex items-center text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white gap-1 text-sm w-fit"
            data-element-id="cloud-storage-limit-back-button"
            onClick={() => setWide(false)}
          >
            <ChevronLeftIcon className="w-4 h-4" />
            <Trans id="Back" />
          </Button>
          <CloudStoragePlans showExpandControl={false} />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <StorageWarningTile>
              <SmallWarningTriangleIcon className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </StorageWarningTile>
            <div>
              <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                <Trans id="Cloud Storage Limit Exceeded" />
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                <Trans
                  id={'"{attachmentName}" ({0}) exceeds your available storage.'}
                  values={{
                    attachmentName: name,
                    0: formatBytes(size),
                  }}
                />
              </p>
            </div>
          </div>
          {syncStats ? (
            <div className="bg-slate-50 dark:bg-white/5 p-3 rounded-xl">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-600 dark:text-slate-300">
                    {formatBytes(syncStats.totalUsageBytes)}
                    {" /"}{" "}
                    {syncStats.limitUsageBytes === Number.MAX_SAFE_INTEGER
                      ? i18n._("Unlimited")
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
                    <Trans id="Review usage" />
                  </LinkButton>
                </div>
                {syncStats.storageBreakdown ? (
                  <StorageUsageSummary
                    storageBreakdown={syncStats.storageBreakdown}
                    limitUsageBytes={syncStats.limitUsageBytes}
                    syncLoading={syncLoading}
                  />
                ) : null}
              </div>
            </div>
          ) : null}
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <Trans id="You can continue without sync - the file will only be available on this device." />
          </p>
          <div className="flex flex-col gap-2">
            <ThemedButton
              data-element-id="cloud-storage-limit-upgrade-button"
              theme="blue"
              className="w-full justify-center"
              onClick={() => setWide(true)}
            >
              <Trans id="Upgrade Cloud Storage ($4.17/m)" />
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
              <Trans id="Continue Without Cloud Sync" />
            </ThemedButton>
          </div>
          <DontShowThisAgainLabel>
            <Field
              className="rounded border-slate-300 focus:ring-blue-500 dark:border-slate-600 text-blue-600"
              data-element-id="cloud-storage-limit-dont-show-again-checkbox"
              type="checkbox"
              checked={dontShowStorageLimitPopup}
              onChange={(event) => setDontShowStorageLimitPopup(event.target.checked)}
            />
            <Trans id="Don't show this again" />
          </DontShowThisAgainLabel>
        </div>
      )}
    </AppDialog>
  );
}
