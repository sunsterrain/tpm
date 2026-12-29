import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { OpenInNewIcon } from "../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { ImportDataSection } from "./ImportDataSection.tsx";

import { ButtonServerIcon } from "./ui/ButtonServerIcon.tsx";
import { parseImportedChats } from "./parseImportedChats.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { ButtonImportIcon } from "./ui/ButtonImportIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

interface DataActionButtonsProps {
  setShowExportSelections: Dispatch<SetStateAction<boolean>>;
  isProcessing: boolean;
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  onImportData: (value: {
    success: { data: { chats: Record<string, any>[] } };
    fail: any[];
  }) => void;
  i18n: any;
  setShowDeleteConfirmation: Dispatch<SetStateAction<boolean>>;
  allowImportFromOpenAI: boolean;
  setShowOpenAIExportHelp: Dispatch<SetStateAction<boolean>>;
}

export function DataActionButtons({
  setShowExportSelections,
  isProcessing,
  setIsProcessing,
  setErrorMessage,
  onImportData,
  i18n,
  setShowDeleteConfirmation,
  allowImportFromOpenAI,
  setShowOpenAIExportHelp,
}: DataActionButtonsProps) {
  return (
    <div className="flex items-center my-4 flex-wrap gap-2">
      <ActionButton
        icon={<OpenInNewIcon className="w-4 h-4 me-2" />}
        data-element-id="settings-data-export-button"
        onClick={() => setShowExportSelections((wasOpen) => !wasOpen)}
        type="button"
        className="transition-colors disabled:cursor-default"
        padding="mini"
        disabled={isProcessing}
      >
        <Trans id="Export" />
      </ActionButton>
      <ImportDataSection
        setIsProcessing={setIsProcessing}
        setErrorMessage={setErrorMessage}
        onImportData={onImportData}
        i18n={i18n}
        isProcessing={isProcessing}
      />
      <SettingsDataDeleteAllButton
        icon={<ButtonServerIcon />}
        data-element-id="settings-data-delete-all-button"
        type="button"
        onClick={() => setShowDeleteConfirmation(true)}
        disabled={isProcessing}
      >
        <Trans id="Delete All Local Data" />
      </SettingsDataDeleteAllButton>
      {allowImportFromOpenAI ? (
        <div className="flex items-center w-full gap-2 flex-wrap">
          <ActionButton
            className="transition-colors whitespace-nowrap disabled:cursor-default"
            padding="mini"
            icon={<ButtonImportIcon />}
            data-element-id="settings-data-import-openai-button"
            type="button"
            onClick={() => {
              const inputElement = document.createElement("input");
              inputElement.type = "file";
              inputElement.accept = "application/json";
              inputElement.onchange = (event: any) => {
                const file = event.target!.files[0];
                if (!file) return;
                setIsProcessing(true);
                setErrorMessage("");
                const fileReader = new FileReader();
                fileReader.onload = (event: any) => {
                  const fileContent = event.target!.result;
                  try {
                    const parsed = JSON.parse(fileContent);
                    const { failedChats, validChats } = parseImportedChats(parsed);
                    onImportData({
                      success: {
                        data: {
                          chats: validChats,
                        },
                      },
                      fail: failedChats,
                    });
                  } catch (error) {
                    console.error(error);
                    setErrorMessage(i18n._(somethingWentWrongMessage));
                  } finally {
                    setIsProcessing(false);
                  }
                };
                fileReader.readAsText(file);
              };
              inputElement.click();
            }}
            disabled={isProcessing}
          >
            <Trans id="Import From OpenAI" />
          </ActionButton>
          <Button
            data-element-id="settings-data-openai-guide-button"
            onClick={() => setShowOpenAIExportHelp((wasOpen) => !wasOpen)}
            className="text-center text-blue-500 hover:text-blue-700"
          >
            <Trans id="How to export data from OpenAI?" />
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function SettingsDataDeleteAllButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-medium inline-flex items-center focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors text-sm px-2 py-1 border disabled:cursor-default text-white border-transparent shadow-sm disabled:bg-gray-400 bg-orange-600 hover:bg-orange-700 focus:ring-orange-500"
      {...props}
    />
  );
}
