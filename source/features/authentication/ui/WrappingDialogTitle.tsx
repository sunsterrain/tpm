import type { ComponentProps } from "react";
import { DialogTitle } from "@headlessui/react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function WrappingDialogTitle({ className, ...props }: ComponentProps<typeof DialogTitle>) {
  return (
    <DialogTitle
      className={joinClassNames(
        "text-slate-900 dark:text-white text-xl font-semibold break-words",
        className,
      )}
      {...props}
    />
  );
}
