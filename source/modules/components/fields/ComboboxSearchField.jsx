import { ComboboxField } from "../ui/ComboboxField.jsx";

export function ComboboxSearchField(props) {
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
