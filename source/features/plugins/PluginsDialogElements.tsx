import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import type { ComponentProps } from "react";

type PluginEnabledSwitchProps = Omit<
  ComponentProps<typeof ConfigurableToggleSwitch>,
  "spacedBelow"
> & {
  spacedBelow: boolean | undefined;
};

export function PluginEnabledSwitch({ spacedBelow, ...props }: PluginEnabledSwitchProps) {
  return (
    <ConfigurableToggleSwitch
      allowShrink={true}
      labelOrder="last"
      className={spacedBelow ? "mb-4" : undefined}
      {...props}
    />
  );
}
