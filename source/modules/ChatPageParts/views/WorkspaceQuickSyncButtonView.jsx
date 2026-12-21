import { useSession } from "../../Session.jsx";
import { WorkspaceQuickSyncButton } from "../../components/buttons/WorkspaceQuickSyncButton.jsx";
import { i18n } from "@lingui/core";
import { SyncIcon } from "../../icons/ReactIconsPair.jsx";
export function WorkspaceQuickSyncButtonView() {
  let { sync, syncLoading, syncStatus } = useSession();
  return syncLoading ||
    "started" === syncStatus ||
    "scheduled" === syncStatus ||
    "error" === syncStatus ? null : (
    <WorkspaceQuickSyncButton
      onClick={(event) => {
        event.stopPropagation();
        sync();
      }}
      data-tooltip-id="global"
      data-tooltip-content={i18n._({
        id: "lb_UU4",
      })}
    >
      <span className="-scale-x-100">
        <SyncIcon className="w-5 h-5" />
      </span>
    </WorkspaceQuickSyncButton>
  );
}
