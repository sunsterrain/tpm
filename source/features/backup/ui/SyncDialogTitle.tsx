import type { ComponentProps } from "react";
import { DialogTitle } from "@headlessui/react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SyncDialogTitle({ className, ...props }: ComponentProps<typeof DialogTitle>) {
  return (
    <DialogTitle
      className={joinClassNames(
        "text-gray-900 dark:text-white text-xl font-semibold mt-5",
        className,
      )}
      {...props}
    />
  );
}
