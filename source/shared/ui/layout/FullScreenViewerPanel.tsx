import { DialogPanel } from "@headlessui/react";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function FullScreenViewerPanel({ className, ...props }: ComponentProps<typeof DialogPanel>) {
  return (
    <DialogPanel
      className={joinClassNames(
        "group fixed inset-0 flex flex-col bg-black/95 text-white backdrop-blur-md transition-opacity duration-200 ease-out data-[closed]:opacity-0 motion-reduce:duration-0",
        className,
      )}
      {...props}
    />
  );
}
