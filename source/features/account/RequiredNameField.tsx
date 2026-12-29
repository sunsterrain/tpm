import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ChangeEventHandler, ReactNode } from "react";

interface RequiredNameFieldProps {
  elementId: string;
  name: string;
  autoComplete: "given-name" | "family-name";
  label: ReactNode;
  errorText: ReactNode;
  value: string;
  showValidation: boolean;
  onChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  disabled: boolean;
}

/** Required name input; shows `errorText` once validation runs on an empty value. */
export function RequiredNameField({
  elementId,
  name,
  autoComplete,
  label,
  errorText,
  value,
  showValidation,
  onChange,
  disabled,
}: RequiredNameFieldProps) {
  const isMissing = showValidation && !value.trim();
  const errorId = `${elementId}-error`;
  return (
    <FieldLabel layout="column" gap="2">
      <FormLabel as="span">
        {label}
        <Text aria-hidden="true" tone="danger">
          {" "}
          {"*"}
        </Text>
      </FormLabel>
      <StyledTextInput
        data-element-id={`${elementId}-input`}
        name={name}
        autoComplete={autoComplete}
        aria-required="true"
        aria-invalid={isMissing}
        aria-describedby={isMissing ? errorId : undefined}
        value={value}
        onChange={onChange}
        disabled={disabled}
      />
      {isMissing ? (
        <Text id={errorId} role="alert" scale="sm" tone="danger">
          {errorText}
        </Text>
      ) : null}
    </FieldLabel>
  );
}
