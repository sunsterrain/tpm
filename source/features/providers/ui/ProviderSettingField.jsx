import { Field } from "../../../shared/ui/Field.jsx";

export function ProviderSettingField(props) {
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
