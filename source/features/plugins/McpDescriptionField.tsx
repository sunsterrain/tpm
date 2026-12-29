import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import { useLingui, Trans } from "@lingui/react";

import { FormFieldLabel } from "./ui/FormFieldLabel.tsx";

import type { Dispatch, SetStateAction } from "react";

interface McpDescriptionFieldProps {
  value: string;
  onChange: Dispatch<SetStateAction<string>>;
  disabled: boolean;
}

/** Longer description of the connection; Ctrl or Cmd + Enter sends the form. */
export function McpDescriptionField({ value, onChange, disabled }: McpDescriptionFieldProps) {
  const { _: translate } = useLingui();
  return (
    <div>
      <FormFieldLabel htmlFor="mcp-description">
        <Trans id="Description (Markdown supported)" />
      </FormFieldLabel>
      <TextAreaField
        variant="inset"
        scale="tall"
        className="rounded-lg resize-y"
        layout="plain"
        data-element-id="mcp-new-description-textarea"
        id="mcp-description"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event: any) => {
          if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            const formElement = event.target.closest("form");
            if (formElement) {
              formElement.requestSubmit();
            }
          }
        }}
        placeholder={translate("Enter a detailed description for this MCP connection...")}
        rows={4}
        disabled={disabled}
      />
    </div>
  );
}
