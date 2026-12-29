import { Field } from "../../../shared/ui/Field.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

export function ConfirmInputField(props: FieldProps) {
  return (
    <Field
      text="fine"
      greyWhenDisabled
      tone="strong"
      hint="slate"
      rounded="lg"
      padding="x3"
      fill="slatePlain"
      py="2.5"
      fullHeight
      lineColor="slate"
      bordered
      disabledCursor="default"
      className="dark:border-white/30 dark:bg-white/20 grow sm:min-w-[300px]"
      {...props}
    />
  );
}
