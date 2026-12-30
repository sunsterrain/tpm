import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ConnectorDeviceColumn({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("flex flex-col items-center gap-2 flex-1 max-w-[120px]", className)}
      {...props}
    />
  );
}
