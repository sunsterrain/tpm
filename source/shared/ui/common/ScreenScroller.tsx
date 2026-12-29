import type { ComponentProps } from "react";

export function ScreenScroller(props: ComponentProps<"div">) {
  return <div className="h-screen overflow-y-auto" {...props} />;
}
