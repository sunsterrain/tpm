import { createEmptyHeaderRow } from "./useMcpConnectionForm.ts";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { ConnectionField } from "./ui/ConnectionField.jsx";
import { ConnectionSecretInput } from "./ui/ConnectionSecretInput.jsx";
import { RemoveTextButton } from "../../shared/ui/buttons/RemoveTextButton.jsx";
import { Trans, useLingui } from "@lingui/react";
import { McpNewHeaderAddButton } from "./McpConnectionFormElements.jsx";

export function McpCustomHeadersFields({
  hasCustomHeaders,
  setHasCustomHeaders,
  locked,
  headerRows,
  updateHeaderRow,
  setHeaderRows,
}) {
  const { _: translate } = useLingui();
  return (
    <Stack space="3">
      <ConfigurableToggleSwitch
        data-element-id="mcp-new-headers-toggle"
        enabled={hasCustomHeaders}
        setEnabled={setHasCustomHeaders}
        label={translate({
          id: "rH18EA" /* Custom HTTP headers */,
        })}
        description={translate({
          id: "OxTGZu" /* Add custom HTTP headers to send with requests to the MCP server. */,
        })}
        locked={locked}
        labelOrder="last"
      />
      {hasCustomHeaders && (
        <Stack space="2">
          {headerRows.map((headerRow, index) => (
            <Column
              data-element-id="mcp-new-header-item"
              data-element-key={headerRow.id}
              responsiveRow
              gap="2"
              alignSm="center"
              key={headerRow.id}
            >
              <ConnectionField
                data-element-id="mcp-new-header-name-input"
                type="text"
                value={headerRow.key}
                onChange={(event) => updateHeaderRow(index, "key", event.target.value)}
                placeholder={translate({
                  id: "HUk3sK" /* Header name */,
                })}
                disabled={locked}
              />
              <ConnectionSecretInput
                data-element-id="mcp-new-header-value-input"
                type="text"
                value={headerRow.value}
                onChange={(event) => updateHeaderRow(index, "value", event)}
                placeholder={translate({
                  id: "odaos8" /* Header value */,
                })}
                disabled={locked}
              />
              {headerRows.length > 1 && (
                <RemoveTextButton
                  data-element-id="mcp-new-header-remove-button"
                  type="button"
                  onClick={() => {
                    setHeaderRows(headerRows.filter((row, rowIndex) => rowIndex !== index));
                  }}
                  padding="cozy"
                  alignSelf="start"
                  alignSelfSm="auto"
                  disabled={locked}
                >
                  <Trans id="t_YqKh" /* Remove */ />
                </RemoveTextButton>
              )}
            </Column>
          ))}
          <McpNewHeaderAddButton
            data-element-id="mcp-new-header-add-button"
            type="button"
            onClick={() => {
              setHeaderRows([...headerRows, createEmptyHeaderRow()]);
            }}
            disabled={locked}
          >
            <Trans id="zB4Ej1" /* + Add header */ />
          </McpNewHeaderAddButton>
        </Stack>
      )}
    </Stack>
  );
}
