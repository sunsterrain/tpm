import type { ReactNode } from "react";
import { Disclosure, DisclosurePanel } from "@headlessui/react";
import { PluginSectionToggle } from "./ui/PluginSectionToggle.tsx";

interface PluginSectionProps {
  variant: "menu" | "list";
  elementId: string;
  title: ReactNode;
  count: number;
  panelRole?: string;
  children: ReactNode;
}

/** Foldable group of plugins, used in the plugins menu and in the plugin manager. */
export function PluginSection({
  variant,
  elementId,
  title,
  count,
  panelRole,
  children,
}: PluginSectionProps) {
  return (
    <Disclosure defaultOpen={true}>
      {({ open }) => (
        <>
          <PluginSectionToggle
            variant={variant}
            data-element-id={elementId}
            title={title}
            count={count}
            open={open}
          />
          <DisclosurePanel
            role={panelRole}
            className={variant === "list" ? "flex flex-col gap-1" : undefined}
          >
            {children}
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}
