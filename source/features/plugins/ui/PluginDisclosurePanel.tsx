import { DisclosurePanel } from "@headlessui/react";
import type { ComponentProps } from "react";

export function PluginDisclosurePanel(props: ComponentProps<typeof DisclosurePanel>) {
  return <DisclosurePanel className="flex flex-col gap-1" {...props} />;
}
