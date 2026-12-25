import { useSession } from "../../Session.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { i18n } from "@lingui/core";
import { SyncIcon } from "../../icons/ReactIconsPair.jsx";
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
    <Button
      data-element-id="workspace-quick-sync-button"
      onClick={(event) => {
        event.stopPropagation();
        sync();
      }}
      data-tooltip-id="global"
      data-tooltip-content={i18n._({
        id: "lb_UU4" /* Sync now */,
      })}
      rounded="md"
      layout="rowCenter"
      box="8"
      cursor="default"
      tone="whiteMuted"
      hoverFill="white"
      hoverTone="white"
      className="transition"
    >
      <span className="-scale-x-100">
        <SyncIcon className="w-5 h-5" />
      </span>
    </Button>
  );
}
