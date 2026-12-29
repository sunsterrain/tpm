import { BlockFieldLabel } from "../../shared/ui/fields/BlockFieldLabel.tsx";
import type { FieldLabelProps } from "../../shared/ui/FieldLabel.tsx";

export function PluginSettingLabel({
  missing,
  ...props
}: Omit<FieldLabelProps, "missing"> & { missing: boolean }) {
  return <BlockFieldLabel className={missing ? "text-red-600 dark:text-red-400" : ""} {...props} />;
}
