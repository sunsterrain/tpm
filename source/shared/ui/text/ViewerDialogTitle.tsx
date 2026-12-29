import type { ComponentProps, ReactNode } from "react";
import { DialogTitle } from "@headlessui/react";

export function ViewerDialogTitle(
  props: Omit<ComponentProps<typeof DialogTitle>, "title"> & { title?: ReactNode },
) {
  return <DialogTitle className="text-sm font-medium truncate px-1 min-w-0 flex-1" {...props} />;
}
