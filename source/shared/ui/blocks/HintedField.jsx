import { FieldLabel } from "../FieldLabel.jsx";
import { Paragraph } from "../Paragraph.jsx";
import { Stack } from "../Stack.jsx";
import { RaisedTextField } from "../fields/RaisedTextField.jsx";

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
