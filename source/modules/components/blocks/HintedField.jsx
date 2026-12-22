// A text field with a label above and a grey hint below.
import { Field } from "../ui/Field.jsx";
import { FieldLabel } from "../ui/FieldLabel.jsx";
import { Paragraph } from "../ui/Paragraph.jsx";
import { Stack } from "../ui/Stack.jsx";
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
      <Field
        data-element-id={elementId}
        type="text"
        placeholder={placeholder}
        variant="raised"
        scale="field"
        rounded="md"
        layout="none"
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
