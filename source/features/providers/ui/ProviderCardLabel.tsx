import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ProviderCardLabel({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      className={joinClassNames("min-w-0 truncate text-sm font-semibold", className)}
      {...props}
    />
  );
}
