import { ConnectionField } from "./ui/ConnectionField.tsx";

import { FormFieldLabel } from "./ui/FormFieldLabel.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { Dispatch, ReactNode, SetStateAction } from "react";

type McpTextFieldProps = Omit<FieldProps, "id" | "label" | "onChange"> & {
  id: string;
  label: ReactNode;
  onChange: Dispatch<SetStateAction<string>>;
};

/** One labelled line of the MCP connection form. Other props go to the input. */
export function McpTextField({ id, label, onChange, ...inputProps }: McpTextFieldProps) {
  return (
    <div>
      <FormFieldLabel htmlFor={id}>{label}</FormFieldLabel>
      <ConnectionField id={id} onChange={(event) => onChange(event.target.value)} {...inputProps} />
    </div>
  );
}
