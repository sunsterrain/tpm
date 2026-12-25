import { FolderIcon } from "../../shared/icons/FolderIcon.jsx";
import { ChatbotIcon } from "../../shared/icons/ChatbotIcon.jsx";
import { ObjectPathPatcher } from "../../shared/utils/ObjectPathPatcher.js";
import { ImportDataDialogContent } from "./ImportDataDialogContent.jsx";
import { useEffect, useState } from "react";
import {
  IMPORT_STEP_PREPARING,
  IMPORT_STEP_COMPLETED,
  IMPORT_STEP_ERROR,
  IMPORT_STEP_CONFIRM,
} from "./importSteps.js";
import { isEmptyImportData } from "./isEmptyImportData.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { ChatSearchIcon } from "../chat/search/ChatSearchIcon.jsx";
import {
  useUserInstalledModelIDs,
  useCustomModels,
  useDefaultModel,
  useStreaming,
} from "../models/modelPreferences.js";
import { useCharacterSettings } from "../agents/agentPreferences.js";
import { useUserProfiles } from "../account/accountPreferences.js";
import { useActionButtonsLabel, useHiddenButtons } from "../settings/appearancePreferences.js";
import { useKeyboardShortcuts } from "../settings/appPreferences.js";
import {
  useSuggestKeywords,
  useDefaultSystemMessage,
  useAutomaticTitle,
} from "../chat/chatPreferences.js";
import { useFolderList } from "../chat/history/chatListPreferences.js";
import { usePromptSettings } from "../prompts/promptPreferences.js";
import {
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  usePluginPresets,
  useSearchEngine,
  useUserPluginSettings,
} from "../plugins/pluginPreferences.js";
import {
  listMessageEntries,
  collectLocalBlobAttachments,
} from "../../services/storage/chatStorageHelpers.js";
import { BookmarkBookIcon } from "../../shared/icons/BookmarkBookIcon.jsx";
import { PaperclipIcon } from "../../shared/icons/PaperclipIcon.jsx";
import { saveBlob } from "../../services/storage/ChatStorage.js";
import { getAppStorage } from "../../services/storage/Storage.js";
import { loadExportArchive } from "../../shared/utils/files.js";
import { keyboardShortcuts } from "../settings/settingsDefaults.js";
import { defaultModelId, suggestedModelIds } from "../models/modelDefaults.js";
import { defaultSystemPrompt } from "../chat/generation/prompts.js";
import { cloneValue } from "../../shared/utils/data.js";
import { createShortId } from "../../shared/utils/text.js";
import { migrateUserProfileAPIKeys } from "../../services/storage/legacyStorage.js";
import { defaultUnpinnedActions } from "../../shared/constants/defaultUnpinnedActions.js";
import { SKILL_RESOURCE_TYPE } from "../../shared/constants/ApplicationConstants.js";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.js";
import { v4 as uuidv4 } from "uuid";
import { useDefaultModelParameterSettings } from "../models/useDefaultModelParameterSettings.js";
import { useInstalledPlugins } from "../plugins/useInstalledPlugins.js";
import { useUserCharacters } from "../agents/useUserCharacters.js";
import { useStoredUserPrompts } from "../../services/sync/SyncResponseParser.js";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

export function ImportDataDialog({ open, setOpen, data, onImportDone }) {
  const [importedAttachments, setImportedAttachments] = useState([]);
  const { i18n } = useLingui();
  const [storedUserPrompts, setStoredUserPrompts] = useStoredUserPrompts([]);
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [currentFolders, setFolderList] = useFolderList([]);
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const [currentShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage, setDefaultSystemMessage] =
    useDefaultSystemMessage(defaultSystemPrompt);
  const { setDefaultModelParameters } = useDefaultModelParameterSettings();
  const [streaming, setStreaming] = useStreaming(true);
  const [automaticTitle, setAutomaticTitle] = useAutomaticTitle(true);
  const [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true);
  const [searchEngine, setSearchEngine] = useSearchEngine("google");
  const [currentProfiles, setUserProfiles] = useUserProfiles([]);
  const [currentCustomModels, setCustomModels] = useCustomModels([]);
  const [hiddenButtons, setHiddenButtons] = useHiddenButtons(defaultUnpinnedActions);
  const [actionButtonsLabel, setActionButtonsLabel] = useActionButtonsLabel(true);
  const [customSearchEngineID, setCustomSearchEngineID] = useCustomSearchEngineID("");
  const [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey("");
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const [pluginPresets, setPluginPresets] = usePluginPresets([]);
  const [characterSettings, setCharacterSettings] = useCharacterSettings({});
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [userInstalledModelIDs, setUserInstalledModelIDs] =
    useUserInstalledModelIDs(suggestedModelIds);
  const [statusMessage, setStatusMessage] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [importStep, setImportStep] = useState(IMPORT_STEP_PREPARING);
  const [showFailedItems, setShowFailedItems] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const importAllData = async () => {
    try {
      const success = data?.success;
      const allData = cloneValue(
        success.data || {
          chats: success.chats,
        },
      );
      if (isEmptyImportData(allData)) return;
      setIsImporting(true);
      const map = new Map();
      const agentIDs = new Map();
      const folderIDs = new Map();
      const pluginUUIDs = new Map();
      const pluginIDs = new Map();
      const blobIDs = new Map();
      const getNewBlobID = (localBlobID, restoredBlobIDs) => {
        if (!restoredBlobIDs.has(localBlobID)) {
          const restoredBlobID = uuidv4();
          restoredBlobIDs.set(localBlobID, restoredBlobID);
          const blobID = blobIDs.get(localBlobID) || [];
          blobID.push(restoredBlobID);
          blobIDs.set(localBlobID, blobID);
        }
        return restoredBlobIDs.get(localBlobID);
      };
      allData.userPrompts?.forEach((userPrompt) => {
        const newPromptID = "pr-" + uuidv4();
        map.set(userPrompt.id, newPromptID);
        userPrompt.id = newPromptID;
        userPrompt.syncedAt = null;
        delete userPrompt.deletedAt;
      });
      (allData.userCharacters || []).forEach((userCharacter) => {
        const newAgentID = "a-" + uuidv4();
        agentIDs.set(userCharacter.id, newAgentID);
        userCharacter.id = newAgentID;
        userCharacter.syncedAt = null;
        delete userCharacter.deletedAt;
      });
      allData.folders?.forEach((folder) => {
        const newFolderID = uuidv4();
        folderIDs.set(folder.id, newFolderID);
        folder.id = newFolderID;
        folder.syncedAt = null;
        delete folder.deletedAt;
      });
      allData.installedPlugins?.forEach((installedPlugin) => {
        const newChatID = uuidv4();
        pluginUUIDs.set(installedPlugin.uuid, newChatID);
        pluginIDs.set(installedPlugin.id, newChatID);
        if (
          !installedPlugin.sourceUUID &&
          BuiltInPluginCatalog.some((item) => item.uuid === installedPlugin.uuid)
        ) {
          installedPlugin.sourceUUID = installedPlugin.uuid;
        }
        installedPlugin.uuid = newChatID;
        installedPlugin.syncedAt = null;
        delete installedPlugin.deletedAt;
        if (data?.attachmentsFile && installedPlugin.skill?.localBlobID) {
          installedPlugin.skill.localBlobID = getNewBlobID(
            installedPlugin.skill.localBlobID,
            new Map(),
          );
          delete installedPlugin.skill.sync;
        }
      });
      allData.userCharacters?.forEach((userCharacter) => {
        Object.values(userCharacter.assignedPlugins || {}).forEach((assignedPlugin) => {
          if (!assignedPlugin) return;
          const newPluginUUID = assignedPlugin.uuid
            ? pluginUUIDs.get(assignedPlugin.uuid)
            : pluginIDs.get(assignedPlugin.id);
          if (newPluginUUID) {
            assignedPlugin.uuid = newPluginUUID;
          }
        });
        if (data?.attachmentsFile) {
          const restoredBlobIDs = new Map();
          userCharacter.trainingFiles?.forEach((trainingFile) => {
            if (trainingFile.metadata?.localBlobID) {
              trainingFile.metadata.localBlobID = getNewBlobID(
                trainingFile.metadata.localBlobID,
                restoredBlobIDs,
              );
            }
          });
        }
      });
      allData.folders?.forEach((folder) => {
        folder.parentID = folderIDs.get(folder.parentID) || folder.parentID;
        if (folder.settings?.assignedAgentID) {
          folder.settings.assignedAgentID =
            agentIDs.get(folder.settings.assignedAgentID) || folder.settings.assignedAgentID;
        }
        if (data?.attachmentsFile) {
          const restoredBlobIDs = new Map();
          folder.settings?.files?.forEach((file) => {
            if (file.metadata?.localBlobID) {
              file.metadata.localBlobID = getNewBlobID(file.metadata.localBlobID, restoredBlobIDs);
            }
          });
        }
      });
      for (const [storeKey, idMap] of [
        ["characterSettings", agentIDs],
        ["promptSettings", map],
      ]) {
        if (allData[storeKey]) {
          allData[storeKey] = Object.fromEntries(
            Object.entries(allData[storeKey]).map(([key, entry]) => [idMap.get(key) || key, entry]),
          );
        }
      }
      if (Array.isArray(allData.pluginPresets)) {
        allData.pluginPresets.forEach((pluginPreset) => {
          pluginPreset.id = uuidv4();
          pluginPreset.pluginUUIDs = pluginPreset.pluginUUIDs?.map(
            (pluginUUID) => pluginUUIDs.get(pluginUUID) || pluginUUID,
          );
        });
      }
      allData.chats?.forEach((chat) => {
        const shortId = createShortId();
        chat.id = shortId;
        chat.chatID = shortId;
        chat.syncedAt = null;
        delete chat.deletedAt;
        delete chat.syncMetadata;
        delete chat.savedControllerState;
        chat.folderID = folderIDs.get(chat.folderID) || chat.folderID;
        if (chat.character) {
          chat.character.id = agentIDs.get(chat.character.id) || chat.character.id;
        }
        chat.linkedPlugins?.forEach((linkedPlugin) => {
          linkedPlugin.uuid = pluginUUIDs.get(linkedPlugin.uuid) || linkedPlugin.uuid;
        });
        listMessageEntries(chat).forEach(({ message }) => {
          if (message.inlineCharacterInfo) {
            message.inlineCharacterInfo.id =
              agentIDs.get(message.inlineCharacterInfo.id) || message.inlineCharacterInfo.id;
          }
          if (message.pluginUUID) {
            message.pluginUUID = pluginUUIDs.get(message.pluginUUID) || message.pluginUUID;
          }
          message.tool_calls?.forEach((tool_call) => {
            if (tool_call.pluginUUID) {
              tool_call.pluginUUID = pluginUUIDs.get(tool_call.pluginUUID) || tool_call.pluginUUID;
            }
          });
          if (Array.isArray(message.content)) {
            message.content.forEach((item) => {
              if (item?.type === SKILL_RESOURCE_TYPE && item.skillUUID) {
                item.skillUUID = pluginUUIDs.get(item.skillUUID) || item.skillUUID;
              }
            });
          }
        });
        Object.values(chat.attachmentRegistry || {}).forEach((attachmentRegistry) => {
          if (attachmentRegistry?.source?.pluginUUID) {
            attachmentRegistry.source.pluginUUID =
              pluginUUIDs.get(attachmentRegistry.source.pluginUUID) ||
              attachmentRegistry.source.pluginUUID;
          }
        });
        if (data?.attachmentsFile) {
          const restoredBlobIDs = new Map();
          for (const localBlobAttachment of collectLocalBlobAttachments(chat)) {
            const newBlobID = getNewBlobID(localBlobAttachment.localBlobID, restoredBlobIDs);
            for (const path of [
              localBlobAttachment.path,
              localBlobAttachment.duplicateBlobPath,
            ].filter(Boolean)) {
              if (
                !ObjectPathPatcher({
                  object: chat,
                  path,
                  patch: (attachment) => ({
                    metadata: {
                      ...attachment.metadata,
                      localBlobID: newBlobID,
                    },
                  }),
                })
              )
                throw Error(`Content not found for imported blob at path: ${path}`);
            }
          }
        }
      });
      if (data?.attachmentsFile) {
        await loadExportArchive(data?.attachmentsFile, async (entryPath, bytes) => {
          if (entryPath.startsWith("attachments/")) {
            const replaced = entryPath.replace("attachments/", "").replace(".blob", "");
            const blob = new Blob([bytes], {
              type: bytes.type || "application/octet-stream",
            });
            for (const item of blobIDs.get(replaced) || [uuidv4()])
              await saveBlob({
                blob,
                id: item,
              });
          }
        });
      }
      if (allData.chats?.length > 0) {
        await getAppStorage().setMany(allData.chats.map((chat) => ["CHAT_" + chat.chatID, chat]));
      }
      let folderList = [];
      if (allData.folders?.length) {
        const foldersByID = {};
        currentFolders.forEach((folder) => {
          foldersByID[folder.id] = folder;
        });
        allData.folders.forEach((folder) => {
          foldersByID[folder.id] = folder;
        });
        folderList = Object.values(foldersByID);
        setFolderList(folderList);
      }
      let mergedPrompts = [];
      if (allData.userPrompts?.length) {
        const promptsByID = {};
        storedUserPrompts.forEach((storedUserPrompt) => {
          promptsByID[storedUserPrompt.id] = storedUserPrompt;
        });
        allData.userPrompts.forEach((userPrompt) => {
          promptsByID[userPrompt.id] = userPrompt;
        });
        mergedPrompts = Object.values(promptsByID);
        setStoredUserPrompts(mergedPrompts);
      }
      let mergedCharacters = [];
      if (allData.userCharacters?.length) {
        const charactersByID = {};
        userCharacters.forEach((userCharacter) => {
          charactersByID[userCharacter.id] = userCharacter;
        });
        allData.userCharacters.forEach((userCharacter) => {
          charactersByID[userCharacter.id] = userCharacter;
        });
        mergedCharacters = Object.values(charactersByID);
        setUserCharacters(mergedCharacters);
      }
      let mergedPlugins = [];
      if (allData.installedPlugins?.length) {
        const pluginsByUUID = {};
        installedPlugins.forEach((installedPlugin) => {
          pluginsByUUID[installedPlugin.uuid] = installedPlugin;
        });
        allData.installedPlugins.forEach((installedPlugin) => {
          pluginsByUUID[installedPlugin.uuid] = installedPlugin;
        });
        mergedPlugins = Object.values(pluginsByUUID);
        setInstalledPlugins(mergedPlugins);
      }
      let mergedCustomModels = [];
      if (allData.customModels?.length) {
        const modelsByID = {};
        currentCustomModels.forEach((customModel) => {
          modelsByID[customModel.id] = customModel;
        });
        allData.customModels.forEach((customModel) => {
          modelsByID[customModel.id] = customModel;
        });
        mergedCustomModels = Object.values(modelsByID);
        setCustomModels(mergedCustomModels);
      }
      let mergedProfiles = [];
      if (allData.userProfiles?.length) {
        let currentProfile;
        const { userProfiles } = migrateUserProfileAPIKeys(allData.userProfiles);
        const profilesByID = {};
        currentProfiles.forEach((existingProfile) => {
          profilesByID[existingProfile.id] = existingProfile;
          if (existingProfile.isCurrent) {
            currentProfile = existingProfile;
          }
        });
        userProfiles.forEach((userProfile) => {
          profilesByID[userProfile.id] = userProfile;
        });
        if (currentProfile) {
          profilesByID[currentProfile.id].isCurrent = true;
        }
        mergedProfiles = Object.values(profilesByID);
        setUserProfiles(mergedProfiles);
      }
      const options = {
        customSearchEngineID: setCustomSearchEngineID,
        customSearchAPIKey: setCustomSearchAPIKey,
        userPluginSettings: (settings) => {
          setUserPluginSettings((previousUserPluginSettings) => ({
            ...previousUserPluginSettings,
            ...settings,
          }));
        },
        pluginPresets: (presets) => {
          if (Array.isArray(presets)) {
            setPluginPresets((previousPluginPresets) => [
              ...previousPluginPresets.filter(
                (previousPluginPreset) =>
                  !presets.some((preset) => preset.id === previousPluginPreset.id),
              ),
              ...presets,
            ]);
          }
        },
        hiddenButtons: setHiddenButtons,
        actionButtonsLabel: setActionButtonsLabel,
        streaming: setStreaming,
        automaticTitle: setAutomaticTitle,
        suggestKeywords: setSuggestKeywords,
        searchEngine: setSearchEngine,
        defaultModel: setDefaultModel,
        defaultSystemMessage: setDefaultSystemMessage,
        defaultModelParameters: (parameters) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            ...parameters,
          }));
        },
        defaultTemperature: (temperature) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            temperature,
          }));
        },
        defaultPresencePenalty: (presencePenalty) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            presencePenalty,
          }));
        },
        defaultFrequencyPenalty: (frequencyPenalty) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            frequencyPenalty,
          }));
        },
        defaultTopP: (topP) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            topP,
          }));
        },
        defaultTopK: (topK) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            topK,
          }));
        },
        defaultMaxTokens: (maxTokens) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            maxTokens,
          }));
        },
        defaultSafetySettings: (safetySettings) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            safetySettings,
          }));
        },
        defaultPromptCachingEnabled: (promptCachingEnabled) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            promptCachingEnabled,
          }));
        },
        defaultContextLimit: (contextLimit) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            contextLimit,
          }));
        },
        defaultReasoningEffort: (reasoningEffort) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            reasoningEffort,
          }));
        },
        keyboardShortcuts: setKeyboardShortcuts,
        characterSettings: (settings) => {
          setCharacterSettings((previousCharacterSettings) => ({
            ...previousCharacterSettings,
            ...settings,
          }));
        },
        promptSettings: (settings) => {
          setPromptSettings((previousPromptSettings) => ({
            ...previousPromptSettings,
            ...settings,
          }));
        },
        userInstalledModelIDs: (modelIDs) => {
          setUserInstalledModelIDs((previousUserInstalledModelIDs) =>
            Array.from(new Set([...previousUserInstalledModelIDs, ...modelIDs])),
          );
        },
      };
      Object.keys(allData).forEach((dataKey) => {
        if (options[dataKey]) {
          options[dataKey](allData[dataKey]);
        }
      });
      const summaryParts = [];
      if (allData.chats?.length) {
        summaryParts.push(
          CoreI18n._({
            id: "iwKytO" /* {0} chats */,
            values: {
              0: allData.chats.length,
            },
          }),
        );
      }
      if (importedAttachments.length > 0) {
        summaryParts.push(
          CoreI18n._({
            id: "d4zItk" /* {0} attachments */,
            values: {
              0: importedAttachments.length,
            },
          }),
        );
      }
      if (allData.userPrompts?.length) {
        summaryParts.push(
          CoreI18n._({
            id: "83la_n" /* {0} prompts */,
            values: {
              0: allData.userPrompts.length,
            },
          }),
        );
      }
      if (allData.userCharacters?.length) {
        summaryParts.push(
          CoreI18n._({
            id: "5AxCxL" /* {0} AI agents */,
            values: {
              0: allData.userCharacters.length,
            },
          }),
        );
      }
      if (allData.installedPlugins?.length) {
        summaryParts.push(
          CoreI18n._({
            id: "yxF19Y" /* {0} plugins */,
            values: {
              0: allData.installedPlugins.length,
            },
          }),
        );
      }
      if (allData.customModels?.length) {
        summaryParts.push(
          CoreI18n._({
            id: "ao4ihU" /* {0} custom models */,
            values: {
              0: allData.customModels.length,
            },
          }),
        );
      }
      if (allData.folders?.length) {
        summaryParts.push(
          CoreI18n._({
            id: "Ftz_t9" /* {0} folders */,
            values: {
              0: allData.folders.length,
            },
          }),
        );
      }
      if (allData.userProfiles?.length) {
        summaryParts.push(
          CoreI18n._({
            id: "WngjJs" /* {0} profiles */,
            values: {
              0: allData.userProfiles.length,
            },
          }),
        );
      }
      const fail = data?.fail;
      setStatusMessage(
        [
          CoreI18n._({
            id: "Bbn1qh" /* Imported {0} */,
            values: {
              0: summaryParts.join(", "),
            },
          }),
          fail?.length &&
            CoreI18n._({
              id: "CoiZM-" /* Skipped {0} chats due to an unsupported format */,
              values: {
                0: fail.length,
              },
            }),
          CoreI18n._({
            id: "gqbLFw" /* The app will restart now. */,
          }),
        ]
          .filter(Boolean)
          .join(". "),
      );
      setImportStep(IMPORT_STEP_COMPLETED);
      setShowFailedItems(!!fail?.length);
      onImportDone?.();
    } catch (error) {
      console.error(error);
      alert(i18n._(somethingWentWrongMessage));
    } finally {
      setIsImporting(false);
    }
  };
  useEffect(() => {
    if (!open) {
      setImportStep(IMPORT_STEP_PREPARING);
      setStatusMessage("");
      setFiltered([]);
      setShowFailedItems(false);
    }
  }, [open]);
  useEffect(() => {
    if (open) {
      validateArchive();
    }
  }, [open]);
  const validateArchive = async () => {
    const success = data?.success;
    if (!success || !(success.data || success.chats)) {
      setStatusMessage(
        CoreI18n._({
          id: "UFFTVk" /* This is not a valid archive file or it has been corrupted. */,
        }),
      );
      setImportStep(IMPORT_STEP_ERROR);
      return;
    }
    const allData = success.data || {
      chats: success.chats,
    };
    if (isEmptyImportData(allData)) {
      setStatusMessage(
        CoreI18n._({
          id: "e50-si" /* This archive file is empty. */,
        }),
      );
      setImportStep(IMPORT_STEP_ERROR);
      return;
    }
    try {
      setIsImporting(true);
      const attachmentPaths = [];
      if (data?.attachmentsFile) {
        await loadExportArchive(data?.attachmentsFile, (entryPath) => {
          if (entryPath.startsWith("attachments/")) {
            attachmentPaths.push(entryPath);
          }
        });
      }
      const length = allData.chats?.length || 0;
      const attachmentCount = attachmentPaths.length;
      const promptCount = allData.userPrompts?.length || 0;
      const agentCount = allData.userCharacters?.length || 0;
      const folderCount = allData.folders?.length || 0;
      const filtered = [
        {
          key: "chats",
          icon: ChatSearchIcon,
          count: length,
          label: CoreI18n._({
            id: "TW0x6g" /* Chats */,
            values: {
              chatCount: length,
            },
          }),
        },
        {
          key: "attachments",
          icon: PaperclipIcon,
          count: attachmentCount,
          label: CoreI18n._({
            id: "Oz2n3Y" /* Attachments */,
            values: {
              attachmentCount,
            },
          }),
        },
        {
          key: "prompts",
          icon: BookmarkBookIcon,
          count: promptCount,
          label: CoreI18n._({
            id: "3EoXV5" /* Prompts */,
            values: {
              promptCount,
            },
          }),
        },
        {
          key: "agents",
          icon: ChatbotIcon,
          count: agentCount,
          label: CoreI18n._({
            id: "I6Udlm" /* AI agents */,
            values: {
              agentCount,
            },
          }),
        },
        {
          key: "folders",
          icon: FolderIcon,
          count: folderCount,
          label: CoreI18n._({
            id: "WIzrtH" /* Folders */,
            values: {
              folderCount,
            },
          }),
        },
      ].filter((item) => item.count > 0);
      if (filtered.length > 0) {
        setFiltered(filtered);
        setImportStep(IMPORT_STEP_CONFIRM);
        return;
      }
    } finally {
      setIsImporting(false);
    }
  };
  const className = "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end";
  const themedButtonClassName = "w-full sm:w-auto";
  const isConfirmStep = importStep === IMPORT_STEP_CONFIRM;
  return (
    <ImportDataDialogContent
      open={open}
      setOpen={setOpen}
      isConfirmStep={isConfirmStep}
      importStep={importStep}
      isImporting={isImporting}
      statusMessage={statusMessage}
      filtered={filtered}
      i18n={i18n}
      data={data}
      showFailedItems={showFailedItems}
      containerClassName={className}
      themedButtonClassName={themedButtonClassName}
      importAllData={importAllData}
    />
  );
}
