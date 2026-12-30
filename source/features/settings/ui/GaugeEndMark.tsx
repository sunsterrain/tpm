import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function GaugeEndMark({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("top-0 start-0 w-full absolute bg-red-500 bottom-0 h-4", className)}
      {...props}
    />
  );
}
