import { DialogPanel } from "@headlessui/react";
import type { ComponentProps } from "react";

export function FullScreenViewerPanel(props: ComponentProps<typeof DialogPanel>) {
  return (
    <DialogPanel
      className="group fixed inset-0 flex flex-col bg-black/95 text-white backdrop-blur-md transition-opacity duration-200 ease-out data-[closed]:opacity-0 motion-reduce:duration-0"
      {...props}
    />
  );
}
