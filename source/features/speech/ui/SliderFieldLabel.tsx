import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SliderFieldLabel({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      className={joinClassNames(
        "font-semibold shrink-0 flex items-center justify-between gap-2",
        className,
      )}
      {...props}
    />
  );
}
