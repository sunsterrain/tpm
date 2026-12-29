import { ConfigurableToggleSwitch } from "./ConfigurableToggleSwitch.tsx";
import type { ComponentProps } from "react";

/** Small switch with its label on the right, as used by the settings screens. */
export function CompactSettingToggle(props: ComponentProps<typeof ConfigurableToggleSwitch>) {
  return (
    <ConfigurableToggleSwitch
      labelOrder="last"
      size="small"
      labelClassName="text-sm font-medium"
      {...props}
    />
  );
}
