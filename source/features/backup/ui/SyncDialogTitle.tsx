import type { ComponentProps } from "react";
import { DialogTitle } from "@headlessui/react";

export function SyncDialogTitle(props: ComponentProps<typeof DialogTitle>) {
  return (
    <DialogTitle className="text-gray-900 dark:text-white text-xl font-semibold mt-5" {...props} />
  );
}
