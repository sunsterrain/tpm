import { Field } from "../../shared/ui/Field.tsx";
import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";

import { Trans } from "@lingui/react";

import { exportSectionOptions } from "./exportSectionOptions.tsx";

import { ExportSelectionPanel } from "./ExportSelectionPanel.tsx";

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
    <div className="my-4">
      <h3 className="font-bold">
        <Trans id="Export Selections" />
      </h3>
      <div className="grid grid-cols-1 xs:grid-cols-2 gap-x-6 gap-y-2 mt-2 w-full">
        {exportSectionOptions.map((exportSectionOption) => (
          <label className="flex items-center space-x-2" key={exportSectionOption.id}>
            <Field
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 disabled:cursor-default disabled:bg-gray-400 disabled:hover:bg-gray-400"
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
          </label>
        ))}
      </div>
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
        <div className="mt-4">
          <div className="text-red-500">
            <Trans id="Click the button below to copy the exported data, then save it to a .json file." />
          </div>
          <div className="mt-1">
            <ActionButton
              data-element-id="settings-data-copy-button"
              className="transition-colors disabled:cursor-default"
              padding="mini"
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
                  <Trans id="Copied!" />
                </span>
              ) : (
                <span>
                  <Trans id="Copy export data to clipboard (JSON)" />
                </span>
              )}
            </ActionButton>
          </div>
        </div>
      ) : null}
    </div>
  );
}
