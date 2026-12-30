import { Field, type FieldProps } from "../../../shared/ui/Field.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ModelParameterField({ className, ...props }: FieldProps) {
  return (
    <Field
      scale="field"
      layout="borderless"
      className={joinClassNames(
        "text-gray-900 dark:text-white rounded-lg dark:bg-zinc-700 mt-2 sm:leading-6 focus:ring-blue-600 ring-1 ring-inset ring-slate-200 dark:ring-white/20 disabled:text-slate-600 dark:text-slate-400",
        className,
      )}
      {...props}
    />
  );
}
