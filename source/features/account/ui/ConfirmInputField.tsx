import { Field, type FieldProps } from "../../../shared/ui/Field.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ConfirmInputField({ className, ...props }: FieldProps) {
  return (
    <Field
      className={joinClassNames(
        "text-base sm:text-sm disabled:bg-gray-200 disabled:text-neutral-400 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 rounded-lg px-3 bg-slate-100 py-2.5 h-full border-slate-300 border disabled:cursor-default dark:border-white/30 dark:bg-white/20 grow sm:min-w-[300px]",
        className,
      )}
      {...props}
    />
  );
}
