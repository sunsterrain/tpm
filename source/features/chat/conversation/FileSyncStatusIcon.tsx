import { tooltip } from "../../../shared/ui/tooltip.ts";
import { i18n } from "@lingui/core";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { CloudFilledIcon } from "../../../shared/icons/CloudFilledIcon.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import type { Attachment } from "../../../shared/types";
import { CloudOffIcon } from "../../../shared/icons/CloudOffIcon.tsx";

interface FileSyncStatusIconProps {
  attachment: Attachment;
  syncsAttachments: boolean;
  className?: string;
}

/** Whether a file is synced, still syncing, or only on this device. */
export function FileSyncStatusIcon({
  attachment,
  syncsAttachments,
  className,
}: FileSyncStatusIconProps) {
  const hasBlobID = !!attachment.blobID;
  const isWaitingForUpload = !hasBlobID && syncsAttachments;
  return (
    <span
      {...tooltip(
        hasBlobID
          ? i18n._("Synced to cloud")
          : isWaitingForUpload
            ? i18n._("Syncing to cloud…")
            : i18n._("Stored on this device only"),
      )}
      className={joinClassNames("inline-flex shrink-0", className)}
    >
      {hasBlobID ? (
        <CloudFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
      ) : isWaitingForUpload ? (
        <LoadingSpinner className="w-4 h-4 text-slate-400 dark:text-slate-500" />
      ) : (
        <CloudOffIcon className="w-4 h-4 text-slate-400 dark:text-slate-500" />
      )}
    </span>
  );
}
