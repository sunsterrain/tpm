import { Stack } from "../../shared/ui/Stack.jsx";
import { ConfirmInputField } from "./ui/ConfirmInputField.jsx";

/** Asks the user to type a phrase before something is deleted for good. */
export function ConfirmPhraseField({ elementId, instructions, value, onValueChange, disabled }) {
  return (
    <Stack space="1">
      <p>{instructions}</p>
      <ConfirmInputField
        data-element-id={elementId}
        type="text"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        disabled={disabled}
      />
    </Stack>
  );
}
