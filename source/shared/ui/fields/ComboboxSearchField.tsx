import { ComboboxField } from "../ComboboxField.tsx";
import type { ComboboxFieldProps } from "../ComboboxField.tsx";

type ComboboxSearchFieldProps = Omit<ComboboxFieldProps, "type" | "placeholder"> & {
  type?: string;
  placeholder?: string;
};

export function ComboboxSearchField(props: ComboboxSearchFieldProps) {
  return (
    <ComboboxField
      layout="filled"
      tone="strong"
      hint="slate"
      rounded="xl"
      fullWidth
      text="base"
      font="normal"
      ps="9"
      fill="slatePlain"
      leading="normal"
      fullHeight
      p="2"
      className="dark:bg-slate-950"
      {...props}
    />
  );
}
