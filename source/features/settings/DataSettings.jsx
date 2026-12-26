import { DataManagementPanel } from "./DataManagementPanel.jsx";
import {
  useDefaultModel,
  useCustomModels,
  useUserInstalledModelIDs,
  useStreaming,
} from "../models/modelPreferences.js";
import { useCharacterSettings } from "../agents/agentPreferences.js";
import { useUserProfiles } from "../account/accountPreferences.js";
import { useHiddenButtons, useActionButtonsLabel } from "./appearancePreferences.js";
import { useKeyboardShortcuts, useLatestSeenUpdate } from "./appPreferences.js";
import { useExportSelections } from "../backup/syncPreferences.js";
import {
  useDefaultSystemMessage,
  useSuggestKeywords,
  useAutomaticTitle,
} from "../chat/chatPreferences.js";
import { useFolderList } from "../chat/history/chatListPreferences.js";
import { usePromptSettings } from "../prompts/promptPreferences.js";
import {
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useUserPluginSettings,
  usePluginPresets,
  useSearchEngine,
} from "../plugins/pluginPreferences.js";
import { chatStorage } from "../../services/storage/ChatStorage.js";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useDefaultModelParameterSettings } from "../models/useDefaultModelParameterSettings.js";
import { keyboardShortcuts as defaultKeyboardShortcuts } from "./settingsDefaults.js";
import { defaultModelId, suggestedModelIds } from "../models/modelDefaults.js";
import { defaultSystemPrompt } from "../chat/generation/prompts.js";
import { defaultUnpinnedActions } from "../../shared/constants/defaultUnpinnedActions.js";
import { useInstalledPlugins } from "../plugins/useInstalledPlugins.js";
import { useUserCharacters } from "../agents/useUserCharacters.js";
import { useStoredUserPrompts } from "../../services/sync/SyncResponseParser.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { useLingui } from "@lingui/react";
import { useState } from "react";

export const DataSettings = ({
  userDataStoreRef,
  title = CoreI18n._({
    id: "dPIVSq" /* App Data */,
  }),
  onImportData,
  allowImportFromOpenAI,
  onViewArchivedChats,
}) => {
  const chatRuntimeContext = useChatRuntimeContext();
  const { i18n } = useLingui();
  const [userPrompts, setStoredUserPrompts] = useStoredUserPrompts([]);
  const [hasCountedData, setHasCountedData] = useState(null);
  const [isCalculatingSize, setIsCalculatingSize] = useState(false);
  const [storedData, setStoredData] = useState({
    chats: [],
    folders: [],
    userPrompts: [],
    userCharacters: [],
  });
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [folderList, setFolderList] = useFolderList([]);
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const [keyboardShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(defaultKeyboardShortcuts);
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage, setDefaultSystemMessage] =
    useDefaultSystemMessage(defaultSystemPrompt);
  const { defaultModelParameters } = useDefaultModelParameterSettings();
  const [streaming, setStreaming] = useStreaming(true);
  const [automaticTitle, setAutomaticTitle] = useAutomaticTitle(true);
  const [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true);
  const [searchEngine, setSearchEngine] = useSearchEngine("google");
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const [customModels, setCustomModels] = useCustomModels([]);
  const [latestSeenUpdate, setLatestSeenUpdate] = useLatestSeenUpdate();
  const [hiddenButtons, setHiddenButtons] = useHiddenButtons(defaultUnpinnedActions);
  const [actionButtonsLabel, setActionButtonsLabel] = useActionButtonsLabel(true);
  const [customSearchEngineID, setCustomSearchEngineID] = useCustomSearchEngineID("");
  const [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey("");
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const [pluginPresets] = usePluginPresets([]);
  const [characterSettings, setCharacterSettings] = useCharacterSettings({});
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [userInstalledModelIDs] = useUserInstalledModelIDs(suggestedModelIds);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [confirmationText, setConfirmationText] = useState("");
  const [exportSelections, setExportSelections] = useExportSelections({
    chats: true,
    folders: true,
    characters: true,
    prompts: true,
    attachments: true,
  });
  const [showExportSelections, setShowExportSelections] = useState(false);
  const [showOpenAIExportHelp, setShowOpenAIExportHelp] = useState(false);
  const [exportedData, setExportedData] = useState(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadLinks, setDownloadLinks] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [progressText, setProgressText] = useState("");
  const { clearAllLocalData } = useHostedUser();
  const countStoredData = async () => {
    const allChats = await userDataStoreRef.current.getAllChats({
      withArchived: true,
    });
    return {
      chats: await chatStorage.getChatsByIDs(allChats.map((chat) => chat.id)),
      folders: folderList,
      userPrompts,
      userCharacters,
      installedPlugins,
      keyboardShortcuts,
      defaultModel,
      defaultSystemMessage,
      defaultModelParameters,
      streaming,
      automaticTitle,
      suggestKeywords,
      searchEngine,
      userProfiles,
      latestSeenUpdate,
      hiddenButtons,
      actionButtonsLabel,
      customSearchEngineID,
      customSearchAPIKey,
      userPluginSettings,
      pluginPresets,
      customModels,
      characterSettings,
      promptSettings,
      userInstalledModelIDs,
    };
  };
  const refreshStoredData = async () => {
    setStoredData(await countStoredData());
    setHasCountedData(true);
    setIsCalculatingSize(false);
  };
  const totalMessageCount = storedData.chats.reduce(
    (accumulator, chat) => accumulator + (chat?.messages?.length || 0),
    0,
  );
  const storedDataSummary = [];
  if (userPrompts.length > 0) {
    storedDataSummary.push(
      `<b>${CoreI18n._({
        id: "YVY9Iw" /* {0} saved prompts */,
        values: {
          0: userPrompts.length,
        },
      })}</b>`,
    );
  }
  if (installedPlugins?.length > 0) {
    storedDataSummary.push(
      `<b>${CoreI18n._({
        id: "yxF19Y" /* {0} plugins */,
        values: {
          0: installedPlugins.length,
        },
      })}</b>`,
    );
  }
  if (customModels.length > 0) {
    storedDataSummary.push(
      `<b>${CoreI18n._({
        id: "ao4ihU" /* {0} custom models */,
        values: {
          0: customModels.length,
        },
      })}</b>`,
    );
  }
  if (userCharacters?.length > 0) {
    storedDataSummary.push(
      `<b>${CoreI18n._({
        id: "WOnzNW" /* {0} agents */,
        values: {
          0: userCharacters.length,
        },
      })}</b>`,
    );
  }
  if (folderList.length > 0) {
    storedDataSummary.push(
      `<b>${CoreI18n._({
        id: "Ftz_t9" /* {0} folders */,
        values: {
          0: folderList.length,
        },
      })}</b>`,
    );
  }
  storedDataSummary.push(
    CoreI18n._({
      id: "FFdlNU" /* <b>{0} chats</b> ({1} archived) with <b>{messagesCount} messages</b> on this device. */,
      values: {
        0: storedData.chats.length,
        1: storedData.chats.filter((chat) => chat.archivedAt).length,
        messagesCount: totalMessageCount,
      },
    }),
  );
  return (
    <DataManagementPanel
      title={title}
      isDataCalculated={hasCountedData}
      storedDataSummary={storedDataSummary}
      setIsCalculatingSize={setIsCalculatingSize}
      refreshStoredData={refreshStoredData}
      isCalculating={isCalculatingSize}
      setShowExportSelections={setShowExportSelections}
      isProcessing={isProcessing}
      setIsProcessing={setIsProcessing}
      setErrorMessage={setErrorMessage}
      onImportData={onImportData}
      i18n={i18n}
      setShowDeleteConfirmation={setShowDeleteConfirmation}
      allowImportFromOpenAI={allowImportFromOpenAI}
      setShowOpenAIExportHelp={setShowOpenAIExportHelp}
      showOpenAIExportHelp={showOpenAIExportHelp}
      progressText={progressText}
      showExportSelections={showExportSelections}
      exportSelections={exportSelections}
      setExportSelections={setExportSelections}
      setDownloadLinks={setDownloadLinks}
      setProgressText={setProgressText}
      countStoredData={countStoredData}
      setExportedData={setExportedData}
      chatRuntimeContext={chatRuntimeContext}
      exportedData={exportedData}
      setIsCopied={setIsCopied}
      isCopied={isCopied}
      downloadLinks={downloadLinks}
      showDeleteConfirmation={showDeleteConfirmation}
      confirmationText={confirmationText}
      setConfirmationText={setConfirmationText}
      clearAllLocalData={clearAllLocalData}
      errorMessage={errorMessage}
      onViewArchivedChats={onViewArchivedChats}
    />
  );
};
