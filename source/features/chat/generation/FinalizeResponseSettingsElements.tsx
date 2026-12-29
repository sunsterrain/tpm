import { Stack } from "../../../shared/ui/Stack.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function FinalizeInstructionSection(props: StackProps) {
  return <Stack textSize="sm" weight="medium" tone="strong" spaceX="1" {...props} />;
}

export function FinalizePromptTextArea(props: FieldProps) {
  return (
    <TextAreaField
      variant="soft15"
      layout="filled"
      text="fine"
      rounded="xl"
      fullWidth
      font="normal"
      leading="normal"
      p="3"
      {...props}
    />
  );
}
