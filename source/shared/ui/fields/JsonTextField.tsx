import { Stack } from "../Stack.tsx";
import { FormLabel } from "../FormLabel.tsx";
import { StyledTextarea } from "../StyledTextarea.tsx";
import type { ReactNode } from "react";

interface JsonTextFieldProps {
  elementId: string;
  label: ReactNode;
  hint?: ReactNode;
  placeholder: string;
  value: string | undefined;
  onValueChange: (value: string) => void;
  disabled: boolean;
}

/** Labelled text area for a JSON value, with an optional hint under the label. */
export function JsonTextField({
  elementId,
  label,
  hint,
  placeholder,
  value,
  onValueChange,
  disabled,
}: JsonTextFieldProps) {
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
