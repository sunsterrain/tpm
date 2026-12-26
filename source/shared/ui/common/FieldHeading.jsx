import { FormLabel } from "../FormLabel.jsx";
import { Stack } from "../Stack.jsx";

export function FieldHeading({ "data-element-id": elementId, htmlFor, label, hint }) {
  return (
    <div>
      <FormLabel data-element-id={elementId} htmlFor={htmlFor}>
        {label}
      </FormLabel>
      <Stack mt="1" tone="body" textSize="sm">
        {hint}
      </Stack>
    </div>
  );
}
