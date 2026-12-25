import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";

export function ModelSearchInputFrame(props) {
  return (
    <Field
      variant="soft15"
      layout="filled"
      dimmedWhenDisabled="dark"
      greyWhenDisabled
      rounded="xl"
      padding="x4"
      fullWidth
      text="base"
      font="normal"
      leading="normal"
      growWide
      {...props}
    />
  );
}

export function ModelPickerModelItem(props) {
  return (
    <Button
      tone="strong"
      rounded="xl"
      layout="block"
      fullWidth
      padding="iconMd"
      cursor="pointer"
      position="relative"
      className="select-none hover:bg-gray-100 dark:hover:bg-gray-600"
      {...props}
    />
  );
}
