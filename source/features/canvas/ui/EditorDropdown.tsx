import { Menu } from "@headlessui/react";
import type { ComponentProps } from "react";

export function EditorDropdown(props: ComponentProps<typeof Menu>) {
  return <Menu as="div" className="relative flex text-start ms-auto z-10" {...props} />;
}
