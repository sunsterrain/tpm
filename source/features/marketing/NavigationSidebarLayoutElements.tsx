import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

type WorkspaceContentAreaProps = Omit<StackProps, "isResizing" | "isChatTab"> & {
  isResizing: boolean;
  isChatTab: boolean;
};

export function WorkspaceContentArea({
  isResizing,
  isChatTab,
  ...props
}: WorkspaceContentAreaProps) {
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
