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
    <div className="space-y-2 pb-2">
      <label className="font-semibold shrink-0">{label}</label>
      <RaisedTextField
        data-element-id={elementId}
        type="text"
        placeholder={placeholder}
        variant="raised"
        autoComplete="off"
        value={value}
        onChange={onChange}
      />
      <p className="text-xs text-gray-500">{children}</p>
    </div>
  );
}
