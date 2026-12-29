import { useLingui, Trans } from "@lingui/react";

import { FormFieldLabel } from "./ui/FormFieldLabel.tsx";
import { McpNewDescriptionText } from "./McpConnectionFormElements.tsx";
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
        <Trans id="m1x-M6" /* Description (Markdown supported) */ />
      </FormFieldLabel>
      <McpNewDescriptionText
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
        placeholder={translate({
          id: "wDLneH" /* Enter a detailed description for this MCP connection... */,
        })}
        rows={4}
        disabled={disabled}
      />
    </div>
  );
}
