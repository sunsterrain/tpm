import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function NavigationResizeHandle(props: StackProps) {
  return <Box position="fixed" cursor="resize" layer="100" edges="all" {...props} />;
}

export function NavContainer(props: StackProps) {
  return <Box edges="bottomStart" fullWidth position="fixed" layer="60" {...props} />;
}

export function NavSidebarContainer({
  isSidebarOpen,
  ...props
}: Omit<StackProps, "isSidebarOpen"> & { isSidebarOpen: boolean }) {
  return (
    <Box
      fullWidth
      position="fixed"
      overflow="hidden"
      edges="all"
      className={
        isSidebarOpen
          ? "translate-x-0 opacity-100"
          : "translate-x-[-100%] rtl:translate-x-full opacity-0"
      }
      {...props}
    />
  );
}

export function NavigationToggleDock(props: StackProps) {
  return (
    <Box
      from="medium"
      align="center"
      justify="center"
      position="absolute"
      cursor="resize"
      layer="70"
      transition="colors"
      insetTo="top"
      className="bottom-0 w-2 hover:bg-blue-500/50 active:bg-blue-500/70"
      {...props}
    />
  );
}
