import { Popover } from "@headlessui/react";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function CenteredPopover({ className, ...props }: ComponentProps<typeof Popover>) {
  return (
    <Popover
      className={joinClassNames("relative flex items-center justify-center", className)}
      {...props}
    />
  );
}
