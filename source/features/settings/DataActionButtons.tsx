import { Row } from "../../shared/ui/Row.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { OpenInNewIcon } from "../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { ImportDataSection } from "./ImportDataSection.tsx";
import {
  SettingsDataDeleteAllButton,
  SettingsDataImportOpenaiButton,
} from "./DataManagementPanelElements.tsx";
import { ButtonServerIcon } from "./ui/ButtonServerIcon.tsx";
import { parseImportedChats } from "./parseImportedChats.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { ButtonImportIcon } from "./ui/ButtonImportIcon.tsx";
import { Button } from "../../shared/ui/Button.tsx";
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
    <Row my="4" wrapItems gap="2">
      <ActionButton
        icon={<OpenInNewIcon className="w-4 h-4 me-2" />}
        data-element-id="settings-data-export-button"
        onClick={() => setShowExportSelections((wasOpen) => !wasOpen)}
        type="button"
        transition="colors"
        padding="mini"
        disabledCursor
        disabled={isProcessing}
      >
        <Trans id="GS-Mus" /* Export */ />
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
        <Trans id="mP_ptm" /* Delete All Local Data */ />
      </SettingsDataDeleteAllButton>
      {allowImportFromOpenAI ? (
        <Row fullWidth gap="2" wrapItems>
          <SettingsDataImportOpenaiButton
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
            <Trans id="-wwQdk" /* Import From OpenAI */ />
          </SettingsDataImportOpenaiButton>
          <Button
            data-element-id="settings-data-openai-guide-button"
            onClick={() => setShowOpenAIExportHelp((wasOpen) => !wasOpen)}
            align="center"
            tone="accentLight"
            hoverTone="accentStrong"
          >
            <Trans id="IHD_ra" /* How to export data from OpenAI? */ />
          </Button>
        </Row>
      ) : null}
    </Row>
  );
}
