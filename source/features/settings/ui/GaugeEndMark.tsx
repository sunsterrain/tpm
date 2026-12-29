import type { ComponentProps } from "react";

export function GaugeEndMark(props: ComponentProps<"div">) {
  return <div className="top-0 start-0 w-full absolute bg-red-500 bottom-0 h-4" {...props} />;
}
