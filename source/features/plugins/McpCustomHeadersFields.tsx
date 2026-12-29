import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { createEmptyHeaderRow } from "./useMcpConnectionForm.ts";

import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";

import { ConnectionField } from "./ui/ConnectionField.tsx";
import { ConnectionSecretInput } from "./ui/ConnectionSecretInput.tsx";
import { RemoveTextButton } from "../../shared/ui/buttons/RemoveTextButton.tsx";
import { Trans, useLingui } from "@lingui/react";

import type { Dispatch, SetStateAction } from "react";

interface McpCustomHeadersFieldsProps {
  hasCustomHeaders: boolean;
  setHasCustomHeaders: Dispatch<SetStateAction<boolean>>;
  locked: boolean;
  headerRows: ReturnType<typeof createEmptyHeaderRow>[];
  updateHeaderRow: (index: number, fieldName: string, inputValue: string) => void;
  setHeaderRows: Dispatch<SetStateAction<ReturnType<typeof createEmptyHeaderRow>[]>>;
}

export function McpCustomHeadersFields({
  hasCustomHeaders,
  setHasCustomHeaders,
  locked,
  headerRows,
  updateHeaderRow,
  setHeaderRows,
}: McpCustomHeadersFieldsProps) {
  const { _: translate } = useLingui();
  return (
    <div className="space-y-3">
      <ConfigurableToggleSwitch
        data-element-id="mcp-new-headers-toggle"
        enabled={hasCustomHeaders}
        setEnabled={setHasCustomHeaders}
        label={translate("Custom HTTP headers")}
        description={translate("Add custom HTTP headers to send with requests to the MCP server.")}
        locked={locked}
        labelOrder="last"
      />
      {hasCustomHeaders && (
        <div className="space-y-2">
          {headerRows.map((headerRow, index) => (
            <div
              data-element-id="mcp-new-header-item"
              data-element-key={headerRow.id}
              className="flex flex-col sm:flex-row gap-2 sm:items-center"
              key={headerRow.id}
            >
              <ConnectionField
                data-element-id="mcp-new-header-name-input"
                type="text"
                value={headerRow.key}
                onChange={(event) => updateHeaderRow(index, "key", event.target.value)}
                placeholder={translate("Header name")}
                disabled={locked}
              />
              <ConnectionSecretInput
                data-element-id="mcp-new-header-value-input"
                type="text"
                value={headerRow.value}
                onChange={(event) => updateHeaderRow(index, "value", event)}
                placeholder={translate("Header value")}
                disabled={locked}
              />
              {headerRows.length > 1 && (
                <RemoveTextButton
                  data-element-id="mcp-new-header-remove-button"
                  type="button"
                  onClick={() => {
                    setHeaderRows(headerRows.filter((row, rowIndex) => rowIndex !== index));
                  }}
                  className="px-3 py-2 self-start sm:self-auto"
                  disabled={locked}
                >
                  <Trans id="Remove" />
                </RemoveTextButton>
              )}
            </div>
          ))}
          <LinkButton
            variant="linkHover"
            className="text-sm dark:hover:text-blue-300 focus:outline-none"
            data-element-id="mcp-new-header-add-button"
            type="button"
            onClick={() => {
              setHeaderRows([...headerRows, createEmptyHeaderRow()]);
            }}
            disabled={locked}
          >
            <Trans id="+ Add header" />
          </LinkButton>
        </div>
      )}
    </div>
  );
}
