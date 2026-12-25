import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { Text } from "../../shared/ui/Text.jsx";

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
}) {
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
