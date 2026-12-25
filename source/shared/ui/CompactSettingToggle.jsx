import { ConfigurableToggleSwitch } from "./ConfigurableToggleSwitch.jsx";

/** Small switch with its label on the right, as used by the settings screens. */
export function CompactSettingToggle(props) {
  return (
    <ConfigurableToggleSwitch
      labelOrder="last"
      size="small"
      labelClassName="text-sm font-medium"
      {...props}
    />
  );
}
