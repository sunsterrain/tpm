import type { ComponentProps } from "react";
import { DialogTitle } from "@headlessui/react";

export function WrappingDialogTitle(props: ComponentProps<typeof DialogTitle>) {
  return (
    <DialogTitle
      className="text-slate-900 dark:text-white text-xl font-semibold break-words"
      {...props}
    />
  );
}
