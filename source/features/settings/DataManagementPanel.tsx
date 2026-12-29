import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import { DataActionButtons } from "./DataActionButtons.tsx";
import { ExportSelectionFields } from "./ExportSelectionFields.tsx";

import { ArchivedChatsButton } from "./ArchivedChatsButton.tsx";
import { DELETE_ALL_CONFIRM_TEXT } from "./settingsPanelHelpers.ts";

import { i18n as CoreI18n, type I18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { ButtonServerIcon } from "./ui/ButtonServerIcon.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";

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
      {title ? <h3 className="text-xl font-bold mb-4">{title}</h3> : null}
      {isDataCalculated ? (
        <div
          className="mb-4"
          dangerouslySetInnerHTML={{
            __html: CoreI18n._("You have") + " " + storedDataSummary.join(", "),
          }}
        />
      ) : (
        <LinkButton
          className="font-semibold inline-flex items-center gap-2 justify-start disabled:text-gray-500 disabled:hover:no-underline"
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
          <Trans id="Click to calculate your data usage" />
        </LinkButton>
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
        <div className="my-4">
          <h3 className="font-bold">
            <Trans id="Export Data From OpenAI" />
          </h3>
          <div className="flex flex-wrap mt-2 items-center gap-x-6 gap-y-2">
            <img src="/assets/openai-guide/1.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/2.png" width={3136} height={1764} />
            <img src="/assets/openai-guide/3.png" width={3136} height={1764} />
          </div>
        </div>
      )}
      {isProcessing && progressText ? (
        <div className="my-2 text-sm text-blue-500">{progressText}</div>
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
          <h3 className="font-bold text-orange-500">
            <Trans id="The data is too large to export in one file. It will be split into multiple files." />
          </h3>
          <ul className="mt-2 space-y-2">
            {downloadLinks.map(({ url, fileName }, index) => (
              <li key={url}>
                <a
                  data-element-id="settings-data-export-part-link"
                  data-element-key={fileName}
                  href={url}
                  download={fileName}
                  className="hover:underline text-blue-500 hover:text-blue-700"
                >
                  <Trans
                    id="Part {0}"
                    values={{
                      0: index + 1,
                    }}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {showDeleteConfirmation ? (
        <div className="my-4">
          <div className="text-sm text-red-500 my-4">
            <Trans
              id={
                'This will delete all of your local data from this device, including your chat messages, prompts, agents, custom models, API keys, license key, and reset everything app setting to default. This action is irreversible. Type "{DELETE_ALL_CONFIRM_TEXT}" to the textbox below to confirm.'
              }
              values={{
                DELETE_ALL_CONFIRM_TEXT,
              }}
            />
          </div>
          <div className="my-2">
            <RaisedTextField
              data-element-id="settings-data-delete-confirm-input"
              type="text"
              placeholder={CoreI18n._('Type "{DELETE_ALL_CONFIRM_TEXT}" to confirm', {
                DELETE_ALL_CONFIRM_TEXT,
              })}
              value={confirmationText}
              onChange={(event) => setConfirmationText(event.target.value)}
            />
          </div>
          <ActionButton
            variant="danger"
            className="transition-colors disabled:cursor-default"
            padding="mini"
            icon={<ButtonServerIcon />}
            data-element-id="settings-data-delete-confirm-button"
            type="button"
            onClick={async () => {
              await clearAllLocalData();
              window.location.reload();
            }}
            disabled={confirmationText !== DELETE_ALL_CONFIRM_TEXT}
          >
            <Trans id="Delete everything" />
          </ActionButton>
        </div>
      ) : null}
      {errorMessage && <div className="my-4 text-red-500">{errorMessage}</div>}
      {onViewArchivedChats ? (
        <ArchivedChatsButton onViewArchivedChats={onViewArchivedChats} />
      ) : null}
    </div>
  );
}
