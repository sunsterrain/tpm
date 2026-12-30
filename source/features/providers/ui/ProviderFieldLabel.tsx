import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ProviderFieldLabel({ className, ...props }: ComponentProps<"label">) {
  return (
    <label
      className={joinClassNames(
        "dark:text-white text-slate-900 text-sm font-semibold leading-5 antialiased",
        className,
      )}
      {...props}
    />
  );
}
