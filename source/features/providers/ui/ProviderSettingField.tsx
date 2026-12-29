import { Field } from "../../../shared/ui/Field.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function ProviderSettingField(props: FieldProps) {
  return (
    <Field
      fill="slate"
      tone="strong"
      rounded="xl"
      padding="x3"
      fullWidth
      text="sm"
      borderless
      h="11"
      hint="slateLight"
      className="placeholder:opacity-70 focus:ring-0 disabled:text-neutral-400 dark:placeholder:text-slate-500"
      {...props}
    />
  );
}
