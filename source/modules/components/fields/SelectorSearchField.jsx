import { ComboboxField } from "../ui/ComboboxField.jsx";

export function SelectorSearchField(props) {
  return (
    <ComboboxField
      variant="soft15"
      layout="filled"
      dimmedWhenDisabled="dark"
      greyWhenDisabled
      rounded="xl"
      text="base"
      font="normal"
      leading="normal"
      growWide
      {...props}
    />
  );
}
