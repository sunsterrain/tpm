import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function StorageGaugeTrack({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "my-2 h-4 w-full bg-green-500 rounded-lg overflow-hidden relative",
        className,
      )}
      {...props}
    />
  );
}
