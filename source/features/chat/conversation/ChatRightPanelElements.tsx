import type { CSSProperties } from "react"; import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

type ChatRightPanelFrameProps = Omit<StackProps, "resizing" | "style"> & {
  resizing: boolean;
  style?: CSSProperties;
};

export function ChatRightPanelFrame({ resizing, ...props }: ChatRightPanelFrameProps) {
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
      className={joinClassNames(
        "motion-reduce:duration-0 data-[closed]:opacity-0 max-lg:data-[closed]:translate-x-full rtl:max-lg:data-[closed]:-translate-x-full lg:data-[closed]:basis-0",
        resizing ? "!transition-none select-none" : "",
      )}
      {...props}
    />
  );
}

export function ChatRightPanelResizeButton(props: StackProps) {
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

export function PanelResizeHandle(props: StackProps) {
  return <Box position="fixed" cursor="resize" layer="10" edges="all" {...props} />;
}
