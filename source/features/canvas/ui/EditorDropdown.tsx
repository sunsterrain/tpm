import { Menu } from "@headlessui/react";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function EditorDropdown({ className, ...props }: ComponentProps<typeof Menu>) {
  return (
    <Menu
      as="div"
      className={joinClassNames("relative flex text-start ms-auto z-10", className)}
      {...props}
    />
  );
}
