import { Stack } from "../../../shared/ui/Stack.jsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.jsx";

export function FinalizeInstructionSection(props) {
  return (
    <Stack textSize="sm" weight="medium" tone="strong" spaceX="1" {...props} />
  );
}

export function FinalizePromptTextArea(props) {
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
