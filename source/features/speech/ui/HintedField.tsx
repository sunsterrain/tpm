import { FieldLabel } from "../../../shared/ui/FieldLabel.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { RaisedTextField } from "../../../shared/ui/fields/RaisedTextField.tsx";
import type { ChangeEvent, ReactNode } from "react";

interface HintedFieldProps {
  label: ReactNode;
  "data-element-id": string;
  placeholder: string;
  value: string | number | string[];
  onChange: (event: ChangeEvent<any>) => void;
  children: ReactNode;
}

export function HintedField({
  label,
  "data-element-id": elementId,
  placeholder,
  value,
  onChange,
  children,
}: HintedFieldProps) {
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
