import { Disclosure } from "@headlessui/react";
import { PluginSectionToggle } from "./ui/PluginSectionToggle.jsx";
import { DisclosurePanel } from "@headlessui/react";

export function PluginMenuSection({ elementId, title, plugins, renderPlugin }) {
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
