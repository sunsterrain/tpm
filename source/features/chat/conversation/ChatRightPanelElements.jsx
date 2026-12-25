import { Box } from "../../../shared/ui/Box.jsx";

export function ChatRightPanelFrame(props) {
  return (
    <Box
      fill="page"
      edges="topEnd"
      noShrink
      minZero
      position="fixed"
      overflow="hidden"
      fullHeight
      layer="70"
      shadow="lg"
      duration="300"
      {...props}
    />
  );
}

export function ChatRightPanelResizeButton(props) {
  return (
    <Box
      position="absolute"
      hidden
      cursor="resize"
      layer="20"
      edges="row"
      insetTo="start"
      className="w-1.5 touch-none lg:block hover:bg-blue-500/50 focus-visible:bg-blue-500/50 focus-visible:outline-none"
      {...props}
    />
  );
}

export function PanelResizeHandle(props) {
  return (
    <Box position="fixed" cursor="resize" layer="10" edges="all" {...props} />
  );
}
