import { Text } from "../../../shared/ui/Text.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { i18n } from "@lingui/core";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { CloudFilledIcon } from "../../../shared/icons/CloudFilledIcon.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { CloudOffIcon } from "../../../shared/icons/CloudOffIcon.jsx";

/** Whether a file is synced, still syncing, or only on this device. */
export function FileSyncStatusIcon({ hasBlobID, isWaitingForUpload, textClassName }) {
  return (
    <Text
      {...tooltip(
        hasBlobID
          ? i18n._({
              id: "_6R8Wm" /* Synced to cloud */,
            })
          : isWaitingForUpload
            ? i18n._({
                id: "GX2EO3" /* Syncing to cloud… */,
              })
            : i18n._({
                id: "mMm4ha" /* Stored on this device only */,
              }),
      )}
      layout="inlineFlex"
      noShrink
      className={joinClassNames(textClassName)}
    >
      {hasBlobID ? (
        <CloudFilledIcon className="w-4 h-4 text-blue-600 dark:text-blue-500" />
      ) : isWaitingForUpload ? (
        <LoadingSpinner className="w-4 h-4 text-slate-400 dark:text-slate-500" />
      ) : (
        <CloudOffIcon className="w-4 h-4 text-slate-400 dark:text-slate-500" />
      )}
    </Text>
  );
}
