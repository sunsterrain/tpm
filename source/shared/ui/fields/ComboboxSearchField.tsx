import { ComboboxField, type ComboboxFieldProps } from "../ComboboxField.tsx";
import { joinClassNames } from "../../utils/joinClassNames.ts";

type ComboboxSearchFieldProps = Omit<ComboboxFieldProps, "type" | "placeholder"> & {
  type?: string;
  placeholder?: string;
};

export function ComboboxSearchField({ className, ...props }: ComboboxSearchFieldProps) {
  return (
    <ComboboxField
      layout="filled"
      className={joinClassNames(
        "text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 rounded-xl w-full text-base font-normal ps-9 bg-slate-100 leading-normal h-full p-2 dark:bg-slate-950",
        className,
      )}
      {...props}
    />
  );
}
