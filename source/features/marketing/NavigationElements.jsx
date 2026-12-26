import { Box } from "../../shared/ui/Box.jsx";

export function NavigationResizeHandle(props) {
  return (
    <Box position="fixed" cursor="resize" layer="100" edges="all" {...props} />
  );
}

export function NavContainer(props) {
  return (
    <Box edges="bottomStart" fullWidth position="fixed" layer="60" {...props} />
  );
}

export function NavSidebarContainer({ isSidebarOpen, ...props }) {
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

export function NavigationToggleDock(props) {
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
