import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Box } from "../../shared/ui/Box.jsx";

export function WorkspaceContentArea({ isResizing, isChatTab, ...props }) {
  return (
    <Box
      grow
      ps="0"
      className={joinClassNames(
        "flex-col md:pb-0 md:ps-[--current-sidebar-width]",
        isResizing ? "" : "transition-[padding] duration-300",
        isChatTab ? "" : "pb-[--workspace-height]",
      )}
      {...props}
    />
  );
}
