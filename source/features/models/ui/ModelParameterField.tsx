import { Field } from "../../../shared/ui/Field.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function ModelParameterField(props: FieldProps) {
  return (
    <Field
      scale="field"
      layout="borderless"
      tone="gray"
      rounded="lg"
      fill="zincDark"
      mt="2"
      leading="sm6"
      focusRing="blueStrong"
      className="ring-1 ring-inset ring-slate-200 dark:ring-white/20 disabled:text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}
