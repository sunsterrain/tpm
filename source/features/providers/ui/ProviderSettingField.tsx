import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Field, type FieldProps } from "../../../shared/ui/Field.tsx";

export function ProviderSettingField(props: FieldProps) {
  return (
    <Field
      {...props}
      className={joinClassNames(
        "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white rounded-xl px-3 w-full text-sm border-none h-11 placeholder:text-slate-400 placeholder:opacity-70 focus:ring-0 disabled:text-neutral-400 dark:placeholder:text-slate-500",
        props.className,
      )}
    />
  );
}
