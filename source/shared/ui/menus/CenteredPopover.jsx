import { Popover } from "@headlessui/react";

export function CenteredPopover(props) {
  return (
    <Popover className="relative flex items-center justify-center" {...props} />
  );
}
