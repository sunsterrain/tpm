import { Stack } from "../../shared/ui/Stack.tsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.tsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import type { ReactNode } from "react";

interface ProfileTextFieldProps {
  elementId: string;
  id: string;
  name: string;
  rows: number;
  label: ReactNode;
  hint: ReactNode;
  placeholder: string;
  value: boolean;
  onValueChange: (value: string) => void;
}

/** One free-text field of a user profile, with its heading and hint. */
export function ProfileTextField({
  elementId,
  id,
  name,
  rows,
  label,
  hint,
  placeholder,
  value,
  onValueChange,
}: ProfileTextFieldProps) {
  return (
    <Stack space="2">
      <FieldHeading data-element-id={elementId} htmlFor={id} label={label} hint={hint} />
      <StyledTextarea
        data-element-id={`${elementId}-input`}
        id={id}
        rows={rows}
        name={name}
        value={value || ""}
        placeholder={placeholder}
        onChange={(event) => onValueChange(event.target.value)}
      />
    </Stack>
  );
}
