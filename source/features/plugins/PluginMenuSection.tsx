import { Disclosure } from "@headlessui/react";
import { PluginSectionToggle } from "./ui/PluginSectionToggle.tsx";
import { DisclosurePanel } from "@headlessui/react";
import type { Plugin } from "../../shared/types";
import type { ReactNode } from "react";

interface PluginMenuSectionProps {
  elementId: string;
  title: ReactNode;
  plugins: Plugin[];
  renderPlugin: (plugin: Plugin, index: number, array: Plugin[]) => ReactNode;
}

export function PluginMenuSection({
  elementId,
  title,
  plugins,
  renderPlugin,
}: PluginMenuSectionProps) {
  return (
    <Disclosure defaultOpen={true}>
      {({ open }) => (
        <>
          <PluginSectionToggle
            variant="menu"
            data-element-id={elementId}
            title={title}
            count={plugins.length}
            open={open}
          />
          <DisclosurePanel>{plugins.map(renderPlugin)}</DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}
