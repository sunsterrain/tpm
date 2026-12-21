import { useSession } from "../../Session.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { i18n } from "@lingui/core";
import { SyncIcon } from "../../icons/ReactIconsPair.jsx";
export function WorkspaceQuickSyncButtonView() {
  let { sync, syncLoading, syncStatus } = useSession();
  return syncLoading ||
    "started" === syncStatus ||
    "scheduled" === syncStatus ||
    "error" === syncStatus ? null : (
    <Button
      data-element-id="workspace-quick-sync-button"
      onClick={(event) => {
        event.stopPropagation();
        sync();
      }}
      data-tooltip-id="global"
      data-tooltip-content={i18n._({
        id: "lb_UU4",
      })}
      rounded="md"
      layout="rowCenter"
      box="8"
      cursor="default"
      className="hover:bg-white/20 transition text-white/70 hover:text-white"
    >
      <span className="-scale-x-100">
        <SyncIcon className="w-5 h-5" />
      </span>
    </Button>
  );
}
