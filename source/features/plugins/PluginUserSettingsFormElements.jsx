import { BlockFieldLabel } from "../../shared/ui/fields/BlockFieldLabel.jsx";

export function PluginSettingLabel({ missing, ...props }) {
  return <BlockFieldLabel className={missing ? "text-red-600 dark:text-red-400" : ""} {...props} />;
}
