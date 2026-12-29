import { Popover } from "@headlessui/react";
import type { ComponentProps } from "react";

export function CenteredPopover(props: ComponentProps<typeof Popover>) {
  return <Popover className="relative flex items-center justify-center" {...props} />;
}
