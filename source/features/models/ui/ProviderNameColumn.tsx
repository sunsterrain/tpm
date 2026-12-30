import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ProviderNameColumn({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames("flex-1 gap-0.5 flex flex-col truncate items-start", className)}
      {...props}
    />
  );
}
