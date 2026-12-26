import { tooltip } from "../../shared/ui/tooltip.js";
import { useSession } from "../../services/sync/Session.js";
import { i18n } from "@lingui/core";
import { SyncIcon } from "../../shared/icons/libraryIcons.js";
import { WorkspaceQuickSyncButtonFrame } from "./WorkspaceQuickSyncButtonFrame.jsx";

export function WorkspaceQuickSyncButton() {
  const { sync, syncLoading, syncStatus } = useSession();
  if (
    syncLoading ||
    syncStatus === "started" ||
    syncStatus === "scheduled" ||
    syncStatus === "error"
  )
    return null;
  return (
    <WorkspaceQuickSyncButtonFrame
      data-element-id="workspace-quick-sync-button"
      onClick={(event) => {
        event.stopPropagation();
        sync();
      }}
      {...tooltip(
        i18n._({
          id: "lb_UU4" /* Sync now */,
        }),
      )}
    >
      <span className="-scale-x-100">
        <SyncIcon className="w-5 h-5" />
      </span>
    </WorkspaceQuickSyncButtonFrame>
  );
}
