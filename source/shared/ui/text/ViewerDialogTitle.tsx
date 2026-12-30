import type { ComponentProps, ReactNode } from "react";
import { DialogTitle } from "@headlessui/react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function ViewerDialogTitle({
  className,
  ...props
}: Omit<ComponentProps<typeof DialogTitle>, "title"> & { title?: ReactNode }) {
  return (
    <DialogTitle
      className={joinClassNames("text-sm font-medium truncate px-1 min-w-0 flex-1", className)}
      {...props}
    />
  );
}
