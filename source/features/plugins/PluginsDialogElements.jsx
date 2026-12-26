import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";

export function PluginEnabledSwitch({ spacedBelow, ...props }) {
  return (
    <ConfigurableToggleSwitch
      allowShrink={true}
      labelOrder="last"
      className={spacedBelow ? "mb-4" : undefined}
      {...props}
    />
  );
}
