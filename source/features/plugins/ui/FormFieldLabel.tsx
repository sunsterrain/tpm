import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function FormFieldLabel({ className, ...props }: ComponentProps<"label">) {
  return (
    <label className={joinClassNames("block text-sm font-medium mb-1", className)} {...props} />
  );
}
