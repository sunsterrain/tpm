import { FieldLabel } from "../../../shared/ui/FieldLabel.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { RaisedTextField } from "../../../shared/ui/fields/RaisedTextField.jsx";

export function HintedField({
  label,
  "data-element-id": elementId,
  placeholder,
  value,
  onChange,
  children,
}) {
  return (
    <Stack space="2" pb="2">
      <FieldLabel weight="semibold" fixed>
        {label}
      </FieldLabel>
      <RaisedTextField
        data-element-id={elementId}
        type="text"
        placeholder={placeholder}
        variant="raised"
        autoComplete="off"
        value={value}
        onChange={onChange}
      />
      <Paragraph scale="xs" tone="captionGray">
        {children}
      </Paragraph>
    </Stack>
  );
}
