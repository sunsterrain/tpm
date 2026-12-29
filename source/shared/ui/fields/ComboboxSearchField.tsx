import { ComboboxField, type ComboboxFieldProps } from "../ComboboxField.tsx";

type ComboboxSearchFieldProps = Omit<ComboboxFieldProps, "type" | "placeholder"> & {
  type?: string;
  placeholder?: string;
};

export function ComboboxSearchField(props: ComboboxSearchFieldProps) {
  return (
    <ComboboxField
      layout="filled"
      className="text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 rounded-xl w-full text-base font-normal ps-9 bg-slate-100 leading-normal h-full p-2 dark:bg-slate-950"
      {...props}
    />
  );
}
