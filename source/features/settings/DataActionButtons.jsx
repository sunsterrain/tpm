import { Row } from "../../shared/ui/Row.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { OpenInNewIcon } from "../../shared/icons/OpenInNewIcon.jsx";
import { Trans } from "@lingui/react";
import { ImportDataSection } from "./ImportDataSection.jsx";
import {
  SettingsDataDeleteAllButton,
  SettingsDataImportOpenaiButton,
} from "./DataManagementPanelElements.jsx";
import { ButtonServerIcon } from "./ui/ButtonServerIcon.jsx";
import { parseImportedChats } from "./parseImportedChats.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { ButtonImportIcon } from "./ui/ButtonImportIcon.jsx";
import { Button } from "../../shared/ui/Button.jsx";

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
}) {
  return (
    <Row my="4" wrapItems gap="2">
      <ActionButton
        data-element-id="settings-data-export-button"
        onClick={() => setShowExportSelections((wasOpen) => !wasOpen)}
        type="button"
        transition="colors"
        padding="mini"
        disabledCursor
        disabled={isProcessing}
      >
        <OpenInNewIcon className="w-4 h-4 me-2" />
        <span>
          <Trans id="GS-Mus" /* Export */ />
        </span>
      </ActionButton>
      <ImportDataSection
        setIsProcessing={setIsProcessing}
        setErrorMessage={setErrorMessage}
        onImportData={onImportData}
        i18n={i18n}
        isProcessing={isProcessing}
      />
      <SettingsDataDeleteAllButton
        data-element-id="settings-data-delete-all-button"
        type="button"
        onClick={() => setShowDeleteConfirmation(true)}
        disabled={isProcessing}
      >
        <ButtonServerIcon />
        <span>
          <Trans id="mP_ptm" /* Delete All Local Data */ />
        </span>
      </SettingsDataDeleteAllButton>
      {allowImportFromOpenAI ? (
        <Row fullWidth gap="2" wrapItems>
          <SettingsDataImportOpenaiButton
            data-element-id="settings-data-import-openai-button"
            type="button"
            onClick={() => {
              const inputElement = document.createElement("input");
              inputElement.type = "file";
              inputElement.accept = "application/json";
              inputElement.onchange = (event) => {
                const file = event.target.files[0];
                if (!file) return;
                setIsProcessing(true);
                setErrorMessage("");
                const fileReader = new FileReader();
                fileReader.onload = (event) => {
                  const fileContent = event.target.result;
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
            <ButtonImportIcon />
            <span>
              <Trans id="-wwQdk" /* Import From OpenAI */ />
            </span>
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
