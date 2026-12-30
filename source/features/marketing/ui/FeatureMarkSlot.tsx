import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function FeatureMarkSlot({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames("inline-flex shrink-0 justify-center items-center", className)}
      {...props}
    />
  );
}
