import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import { ExportOptionGrid, SettingsDataExportOption } from "./DataManagementPanelElements.jsx";
import { exportSectionOptions } from "./SettingsPanelElements.jsx";
import { Label } from "../../shared/ui/Label.jsx";
import { ExportSelectionPanel } from "./ExportSelectionPanel.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import stableStringify from "fast-json-stable-stringify";

export function ExportSelectionFields({
  exportSelections,
  setExportSelections,
  isProcessing,
  setIsProcessing,
  setItems,
  setErrorMessage,
  setProgressText,
  countStoredData,
  setExportedData,
  chatRuntimeContext,
  i18n,
  exportedData,
  setIsCopied,
  isCopied,
}) {
  return (
    <Stack my="4">
      <Heading level={3} weight="bold">
        <Trans id="iTDzyV" /* Export Selections */ />
      </Heading>
      <ExportOptionGrid
        columns={{
          base: 1,
          xs: 2,
        }}
      >
        {exportSectionOptions.map((exportSectionOption) => (
          <Label layout="row" align="center" spaceX="2" key={exportSectionOption.id}>
            <SettingsDataExportOption
              data-element-id="settings-data-export-option-checkbox"
              data-element-key={exportSectionOption.id}
              type="checkbox"
              checked={exportSelections[exportSectionOption.id] ?? false}
              onChange={() => {
                const id = exportSectionOption.id;
                setExportSelections({
                  ...exportSelections,
                  [id]: !(exportSelections[id] ?? true),
                });
              }}
              disabled={isProcessing}
            />
            <span>{exportSectionOption.label}</span>
          </Label>
        ))}
      </ExportOptionGrid>
      <ExportSelectionPanel
        setIsProcessing={setIsProcessing}
        setItems={setItems}
        setErrorMessage={setErrorMessage}
        setProgressText={setProgressText}
        countStoredData={countStoredData}
        exportSelections={exportSelections}
        setExportedData={setExportedData}
        chatRuntimeContext={chatRuntimeContext}
        i18n={i18n}
        isProcessing={isProcessing}
      />
      {exportedData ? (
        <Stack mt="4">
          <Text as="div" tone="error">
            <Trans
              id="oyye2v" /* Click the button below to copy the exported data, then save it to a .json file. */
            />
          </Text>
          <Stack mt="1">
            <ActionButton
              data-element-id="settings-data-copy-button"
              transition="colors"
              padding="mini"
              disabledCursor
              onClick={() => {
                navigator.clipboard.writeText(
                  stableStringify(exportedData, {
                    space: 2,
                  }),
                );
                setIsCopied(true);
              }}
            >
              {isCopied ? (
                <span>
                  <Trans id="PiH3UR" /* Copied! */ />
                </span>
              ) : (
                <span>
                  <Trans id="CI0KMI" /* Copy export data to clipboard (JSON) */ />
                </span>
              )}
            </ActionButton>
          </Stack>
        </Stack>
      ) : null}
    </Stack>
  );
}
