import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";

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
    <label className="flex flex-col gap-2">
      <FormLabel as="span">
        {label}
        <span aria-hidden="true" className="text-red-600 dark:text-red-400">
          {" "}
          {"*"}
        </span>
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
        <span id={errorId} role="alert" className="text-sm text-red-600 dark:text-red-400">
          {errorText}
        </span>
      ) : null}
    </label>
  );
}
