import { Stack } from "../Stack.jsx";
import { FormLabel } from "../FormLabel.jsx";
import { StyledTextarea } from "../StyledTextarea.jsx";

/** Labelled text area for a JSON value, with an optional hint under the label. */
export function JsonTextField({
  elementId,
  label,
  hint,
  placeholder,
  value,
  onValueChange,
  disabled,
}) {
  return (
    <Stack space="2">
      <FormLabel as="div">{label}</FormLabel>
      {hint}
      <StyledTextarea
        data-element-id={elementId}
        placeholder={placeholder}
        rows={3}
        value={value}
        onChange={(event) => {
          onValueChange(event.target.value);
        }}
        disabled={disabled}
      />
    </Stack>
  );
}
