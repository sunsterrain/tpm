import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TwoColumnSetting({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("grid grid-cols-2 gap-2 items-center justify-start", className)}
      {...props}
    />
  );
}
