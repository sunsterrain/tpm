import { ConfirmInputField } from "./ui/ConfirmInputField.tsx";
import type { Dispatch, ReactNode, SetStateAction } from "react";

interface ConfirmPhraseFieldProps {
  elementId: string;
  instructions: ReactNode;
  value: string;
  onValueChange: Dispatch<SetStateAction<string>>;
  disabled: boolean;
}

/** Asks the user to type a phrase before something is deleted for good. */
export function ConfirmPhraseField({
  elementId,
  instructions,
  value,
  onValueChange,
  disabled,
}: ConfirmPhraseFieldProps) {
  return (
    <div className="space-y-1">
      <p>{instructions}</p>
      <ConfirmInputField
        data-element-id={elementId}
        type="text"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        disabled={disabled}
      />
    </div>
  );
}
