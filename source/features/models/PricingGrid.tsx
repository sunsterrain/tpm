import type { ComponentProps } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

export function PricingGrid({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("grid grid-cols-3 gap-4 w-full max-w-md", className)}
      {...props}
    />
  );
}
