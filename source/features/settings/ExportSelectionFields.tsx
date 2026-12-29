import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Trans } from "@lingui/react";
import { ExportOptionGrid, SettingsDataExportOption } from "./DataManagementPanelElements.tsx";
import { exportSectionOptions } from "./exportSectionOptions.tsx";
import { Label } from "../../shared/ui/Label.tsx";
import { ExportSelectionPanel } from "./ExportSelectionPanel.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import stableStringify from "fast-json-stable-stringify";
import type { I18n } from "@lingui/core";
import type { Dispatch, SetStateAction } from "react";

interface ExportSelectionFieldsProps {
  exportSelections: Record<string, boolean>;
  setExportSelections: (
    nextStateOrUpdater:
      | Record<string, boolean>
      | ((previousState: Record<string, boolean>) => Record<string, boolean>),
  ) => void;
  isProcessing: boolean;
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  setItems: (value: any[]) => void;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  setProgressText: Dispatch<SetStateAction<string>>;
  countStoredData: () => void;
  setExportedData: (exportPayload: { data: Record<string, any> }) => void;
  chatRuntimeContext: ChatRuntime;
  i18n: I18n;
  exportedData: any;
  setIsCopied: Dispatch<SetStateAction<boolean>>;
  isCopied: boolean;
}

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
}: ExportSelectionFieldsProps) {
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
                  (stableStringify as any)(exportedData, {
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
