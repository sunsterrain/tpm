import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";

export function ModelSearchInputFrame(props: FieldProps) {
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

export function ModelPickerModelItem(props: ButtonProps) {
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
