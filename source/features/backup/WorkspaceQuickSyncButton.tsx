import { tooltip } from "../../shared/ui/tooltip.ts";
import { useSession } from "../../services/sync/Session.ts";
import { i18n } from "@lingui/core";
import { SyncIcon } from "../../shared/icons/libraryIcons.ts";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

function WorkspaceQuickSyncButtonFrame(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      layout="rowCenter"
      box="8"
      cursor="default"
      tone="whiteMuted"
      hoverFill="white"
      hoverTone="white"
      className="transition"
      {...props}
    />
  );
}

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
