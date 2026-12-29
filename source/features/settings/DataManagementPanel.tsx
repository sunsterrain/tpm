import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import { DataActionButtons } from "./DataActionButtons.tsx";
import { ExportSelectionFields } from "./ExportSelectionFields.tsx";

import { ArchivedChatsButton } from "./ArchivedChatsButton.tsx";
import { DELETE_ALL_CONFIRM_TEXT } from "./settingsPanelHelpers.ts";

import { i18n as CoreI18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { Heading } from "../../shared/ui/Heading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";

import { TextLink } from "../../shared/ui/TextLink.tsx";
import { Box } from "../../shared/ui/Box.tsx";

import { ButtonServerIcon } from "./ui/ButtonServerIcon.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";

import {
  DataSettingsHeading,
  ExportLogoRow,
  DataManagementPanelFrame,
  SettingsDataDeleteConfirmButton,
} from "./DataManagementPanelElements.tsx";
import type { I18n } from "@lingui/core";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface DataManagementPanelProps {
  title: string;
  isDataCalculated: boolean | null;
  storedDataSummary: string[];
  setIsCalculatingSize: Dispatch<SetStateAction<boolean>>;
  refreshStoredData: () => void;
  isCalculating: boolean;
  setShowExportSelections: Dispatch<SetStateAction<boolean>>;
  isProcessing: boolean;
  setIsProcessing: Dispatch<SetStateAction<boolean>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  onImportData: (value: { success: { data: { chats: Record<any, any>[] } }; fail: any[] }) => void;
  i18n: I18n;
  setShowDeleteConfirmation: Dispatch<SetStateAction<boolean>>;
  allowImportFromOpenAI: boolean;
  setShowOpenAIExportHelp: Dispatch<SetStateAction<boolean>>;
  showOpenAIExportHelp: boolean;
  progressText: string;
  showExportSelections: boolean;
  exportSelections: Record<string, boolean>;
  setExportSelections: (
    nextStateOrUpdater:
      | Record<string, boolean>
      | ((previousState: Record<string, boolean>) => Record<string, boolean>),
  ) => void;
  setDownloadLinks: (value: any[]) => void;
  setProgressText: Dispatch<SetStateAction<string>>;
  countStoredData: () => void;
  setExportedData: (exportPayload: { data: Record<string, any> }) => void;
  chatRuntimeContext: ChatRuntime;
  exportedData: { data: Record<string, any> } | null;
  setIsCopied: Dispatch<SetStateAction<boolean>>;
  isCopied: boolean;
  downloadLinks: any[];
  showDeleteConfirmation: boolean;
  confirmationText: string;
  setConfirmationText: Dispatch<SetStateAction<string>>;
  clearAllLocalData: () => void;
  errorMessage: string;
  onViewArchivedChats: MouseEventHandler<HTMLButtonElement>;
}

export function DataManagementPanel({
  title,
  isDataCalculated,
  storedDataSummary,
  setIsCalculatingSize,
  refreshStoredData,
  isCalculating,
  setShowExportSelections,
  isProcessing,
  setIsProcessing,
  setErrorMessage,
  onImportData,
  i18n,
  setShowDeleteConfirmation,
  allowImportFromOpenAI,
  setShowOpenAIExportHelp,
  showOpenAIExportHelp,
  progressText,
  showExportSelections,
  exportSelections,
  setExportSelections,
  setDownloadLinks,
  setProgressText,
  countStoredData,
  setExportedData,
  chatRuntimeContext,
  exportedData,
  setIsCopied,
  isCopied,
  downloadLinks,
  showDeleteConfirmation,
  confirmationText,
  setConfirmationText,
  clearAllLocalData,
  errorMessage,
  onViewArchivedChats,
}: DataManagementPanelProps) {
  return (
    <div>
      {title ? <DataSettingsHeading>{title}</DataSettingsHeading> : null}
      {isDataCalculated ? (
        <Stack
          mb="4"
          dangerouslySetInnerHTML={{
            __html:
              CoreI18n._({
                id: "tdX-tp" /* You have */,
              }) +
              " " +
              storedDataSummary.join(", "),
          }}
        />
      ) : (
        <DataManagementPanelFrame
          loading={isCalculating}
          icon={<span>→</span>}
          data-element-id="settings-data-calculate-button"
          onClick={() => {
            setIsCalculatingSize(true);
            setTimeout(() => {
              refreshStoredData();
            }, 500);
          }}
          disabled={isCalculating}
        >
          <Trans id="k4hw1m" /* Click to calculate your data usage */ />
        </DataManagementPanelFrame>
      )}
      <DataActionButtons
        setShowExportSelections={setShowExportSelections}
        isProcessing={isProcessing}
        setIsProcessing={setIsProcessing}
        setErrorMessage={setErrorMessage}
        onImportData={onImportData}
        i18n={i18n}
        setShowDeleteConfirmation={setShowDeleteConfirmation}
        allowImportFromOpenAI={allowImportFromOpenAI}
        setShowOpenAIExportHelp={setShowOpenAIExportHelp}
      />
      {showOpenAIExportHelp && (
        <Stack my="4">
          <Heading level={3} weight="bold">
            <Trans id="7ONgDR" /* Export Data From OpenAI */ />
          </Heading>
          <ExportLogoRow>
            <img src="/assets/openai-guide/1.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/2.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/3.png" width={3136} height={1764} />
          </ExportLogoRow>
        </Stack>
      )}
      {isProcessing && progressText ? (
        <Stack my="2" textSize="sm" tone="accentLight">
          {progressText}
        </Stack>
      ) : null}
      {showExportSelections && (
        <ExportSelectionFields
          exportSelections={exportSelections}
          setExportSelections={setExportSelections}
          isProcessing={isProcessing}
          setIsProcessing={setIsProcessing}
          setItems={setDownloadLinks}
          setErrorMessage={setErrorMessage}
          setProgressText={setProgressText}
          countStoredData={countStoredData}
          setExportedData={setExportedData}
          chatRuntimeContext={chatRuntimeContext}
          i18n={i18n}
          exportedData={exportedData}
          setIsCopied={setIsCopied}
          isCopied={isCopied}
        />
      )}
      {downloadLinks.length ? (
        <div>
          <Heading level={3} weight="bold" tone="warning">
            <Trans
              id="MggrI5" /* The data is too large to export in one file. It will be split into multiple files. */
            />
          </Heading>
          <Stack as="ul" mt="2" space="2">
            {downloadLinks.map(({ url, fileName }, index) => (
              <li key={url}>
                <TextLink
                  data-element-id="settings-data-export-part-link"
                  data-element-key={fileName}
                  href={url}
                  download={fileName}
                  variant="link"
                  className="hover:text-blue-700"
                >
                  <Trans
                    id="Dr0LZI"
                    /* Part {0} */ values={{
                      0: index + 1,
                    }}
                  />
                </TextLink>
              </li>
            ))}
          </Stack>
        </div>
      ) : null}
      {showDeleteConfirmation ? (
        <Stack my="4">
          <Stack textSize="sm" tone="error" my="4">
            <Trans
              id="GQvvxI"
              /* This will delete all of your local data from this device, including your chat messages, pr... */ values={{
                DELETE_ALL_CONFIRM_TEXT,
              }}
            />
          </Stack>
          <Stack my="2">
            <RaisedTextField
              data-element-id="settings-data-delete-confirm-input"
              type="text"
              placeholder={CoreI18n._({
                id: "lK8-TC" /* Type "{DELETE_ALL_CONFIRM_TEXT}" to confirm */,
                values: {
                  DELETE_ALL_CONFIRM_TEXT,
                },
              })}
              value={confirmationText}
              onChange={(event) => setConfirmationText(event.target.value)}
            />
          </Stack>
          <SettingsDataDeleteConfirmButton
            icon={<ButtonServerIcon />}
            data-element-id="settings-data-delete-confirm-button"
            type="button"
            onClick={async () => {
              await clearAllLocalData();
              window.location.reload();
            }}
            disabled={confirmationText !== DELETE_ALL_CONFIRM_TEXT}
          >
            <Trans id="lcqFCW" /* Delete everything */ />
          </SettingsDataDeleteConfirmButton>
        </Stack>
      ) : null}
      {errorMessage && (
        <Box my="4" tone="error">
          {errorMessage}
        </Box>
      )}
      {onViewArchivedChats ? (
        <ArchivedChatsButton onViewArchivedChats={onViewArchivedChats} />
      ) : null}
    </div>
  );
}
