import { ConnectionField } from "./ui/ConnectionField.jsx";

import { FormFieldLabel } from "./ui/FormFieldLabel.jsx";

/** One labelled line of the MCP connection form. Other props go to the input. */
export function McpTextField({ id, label, onChange, ...inputProps }) {
  return (
    <div>
      <FormFieldLabel htmlFor={id}>{label}</FormFieldLabel>
      <ConnectionField id={id} onChange={(event) => onChange(event.target.value)} {...inputProps} />
    </div>
  );
}
