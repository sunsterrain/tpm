import { FolderIcon } from "../icons/FolderIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import { ImportDataDialogView } from "./ImportDataDialogViews/ImportDataDialog.jsx";
import { useEffect, useState } from "react";
import {
  useFolderList3,
  useKeyboardShortcuts7,
  useDefaultModel2,
  useDefaultSystemMessage2,
  useStreaming2,
  useAutomaticTitle2,
  useSuggestKeywords,
  useSearchEngine2,
  useUserProfiles3,
  useCustomModels3,
  useHiddenButtons2,
  useActionButtonsLabel,
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useUserPluginSettings3,
  usePluginPresets2,
  useCharacterSettings3,
  usePromptSettings2,
  useUserInstalledModelIDs,
  IMPORT_STEP_PREPARING,
  isEmptyImportData,
  IMPORT_STEP_COMPLETED,
  messageFWsBTs4,
  IMPORT_STEP_ERROR,
  ChatSearchIcon,
  IMPORT_STEP_CONFIRM,
} from "../ChatPage.jsx";
import {
  BookmarkBookIcon,
  PaperclipIcon,
  saveBlob,
  listMessageEntries,
  collectLocalBlobAttachments,
} from "../ChatStorage.jsx";
import { getAppStorage } from "../Storage.jsx";
import {
  loadExportArchive,
  keyboardShortcuts,
  defaultModelId,
  defaultSystemPrompt,
  defaultUnpinnedActions,
  suggestedModelIds,
  cloneValue,
  createShortId,
  migrateUserProfileAPIKeys,
} from "../ChatUtilities.jsx";
import { SKILL_RESOURCE_TYPE } from "../state/ApplicationConstants.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { v4 as uuidv4 } from "uuid";
import { useDefaultModelParameterSettings } from "../providers/DefaultModelParametersHook.jsx";
import { useInstalledPlugins } from "../plugins/InstalledPluginsHook.jsx";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
import { useStoredUserPrompts } from "../state/SyncResponseParser.jsx";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
export function ImportDataDialog({ open, setOpen, data, onImportDone }) {
  const [items, setItems] = useState([]);
  const { i18n } = useLingui();
  const [storedUserPrompts, setStoredUserPrompts] = useStoredUserPrompts([]);
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [folderList3, setFolderList] = useFolderList3([]);
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const [keyboardShortcuts7, setKeyboardShortcuts] =
    useKeyboardShortcuts7(keyboardShortcuts);
  const [defaultModel, setDefaultModel] = useDefaultModel2(defaultModelId);
  const [defaultSystemMessage, setDefaultSystemMessage] =
    useDefaultSystemMessage2(defaultSystemPrompt);
  const { setDefaultModelParameters } = useDefaultModelParameterSettings();
  const [streaming, setStreaming] = useStreaming2(true);
  const [automaticTitle, setAutomaticTitle] = useAutomaticTitle2(true);
  const [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true);
  const [searchEngine, setSearchEngine] = useSearchEngine2("google");
  const [userProfiles3, setUserProfiles] = useUserProfiles3([]);
  const [customModels3, setCustomModels] = useCustomModels3([]);
  const [hiddenButtons, setHiddenButtons] = useHiddenButtons2(
    defaultUnpinnedActions,
  );
  const [actionButtonsLabel, setActionButtonsLabel] =
    useActionButtonsLabel(true);
  const [customSearchEngineID, setCustomSearchEngineID] =
    useCustomSearchEngineID("");
  const [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey("");
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings3(
    {},
  );
  const [pluginPresets, setPluginPresets] = usePluginPresets2([]);
  const [characterSettings, setCharacterSettings] = useCharacterSettings3({});
  const [promptSettings, setPromptSettings] = usePromptSettings2({});
  const [userInstalledModelIDs, setUserInstalledModelIDs] =
    useUserInstalledModelIDs(suggestedModelIds);
  const [text, setText] = useState("");
  const [filtered, setItems5] = useState([]);
  const [state, setState] = useState(IMPORT_STEP_PREPARING);
  const [flag, setFlag] = useState(false);
  const [flag2, setFlag2] = useState(false);
  const handleThemedButtonClick = async () => {
    try {
      const success = data?.success;
      const allData = cloneValue(
        success.data || {
          chats: success.chats,
        },
      );
      if (isEmptyImportData(allData)) return;
      setFlag2(true);
      const map = new Map();
      const agentIDs = new Map();
      const folderIDs = new Map();
      const pluginUUIDs = new Map();
      const pluginIDs = new Map();
      const blobIDs = new Map();
      const getNewBlobID = (localBlobID, map7) => {
        if (!map7.has(localBlobID)) {
          const uuidv4Result = uuidv4();
          map7.set(localBlobID, uuidv4Result);
          const blobID = blobIDs.get(localBlobID) || [];
          blobID.push(uuidv4Result);
          blobIDs.set(localBlobID, blobID);
        }
        return map7.get(localBlobID);
      };
      for (const [value, value2] of (allData.userPrompts?.forEach(
        (userPrompt) => {
          const text2 = "pr-" + uuidv4();
          map.set(userPrompt.id, text2);
          userPrompt.id = text2;
          userPrompt.syncedAt = null;
          delete userPrompt.deletedAt;
        },
      ),
      (allData.userCharacters || []).forEach((userCharacter) => {
        const text2 = "a-" + uuidv4();
        agentIDs.set(userCharacter.id, text2);
        userCharacter.id = text2;
        userCharacter.syncedAt = null;
        delete userCharacter.deletedAt;
      }),
      allData.folders?.forEach((folder) => {
        const uuidv4Result = uuidv4();
        folderIDs.set(folder.id, uuidv4Result);
        folder.id = uuidv4Result;
        folder.syncedAt = null;
        delete folder.deletedAt;
      }),
      allData.installedPlugins?.forEach((installedPlugin) => {
        const uuidv4Result = uuidv4();
        pluginUUIDs.set(installedPlugin.uuid, uuidv4Result);
        pluginIDs.set(installedPlugin.id, uuidv4Result);
        if (
          !installedPlugin.sourceUUID &&
          BuiltInPluginCatalog.some(
            (item) => item.uuid === installedPlugin.uuid,
          )
        ) {
          installedPlugin.sourceUUID = installedPlugin.uuid;
        }
        installedPlugin.uuid = uuidv4Result;
        installedPlugin.syncedAt = null;
        delete installedPlugin.deletedAt;
        if (data?.attachmentsFile && installedPlugin.skill?.localBlobID) {
          installedPlugin.skill.localBlobID = getNewBlobID(
            installedPlugin.skill.localBlobID,
            new Map(),
          );
          delete installedPlugin.skill.sync;
        }
      }),
      allData.userCharacters?.forEach((userCharacter) => {
        Object.values(userCharacter.assignedPlugins || {}).forEach(
          (assignedPlugin) => {
            if (!assignedPlugin) return;
            const newPluginUUID = assignedPlugin.uuid
              ? pluginUUIDs.get(assignedPlugin.uuid)
              : pluginIDs.get(assignedPlugin.id);
            if (newPluginUUID) {
              assignedPlugin.uuid = newPluginUUID;
            }
          },
        );
        if (data?.attachmentsFile) {
          const map7 = new Map();
          userCharacter.trainingFiles?.forEach((trainingFile) => {
            if (trainingFile.metadata?.localBlobID) {
              trainingFile.metadata.localBlobID = getNewBlobID(
                trainingFile.metadata.localBlobID,
                map7,
              );
            }
          });
        }
      }),
      allData.folders?.forEach((folder) => {
        folder.parentID = folderIDs.get(folder.parentID) || folder.parentID;
        if (folder.settings?.assignedAgentID) {
          folder.settings.assignedAgentID =
            agentIDs.get(folder.settings.assignedAgentID) ||
            folder.settings.assignedAgentID;
        }
        if (data?.attachmentsFile) {
          const map7 = new Map();
          folder.settings?.files?.forEach((file) => {
            if (file.metadata?.localBlobID) {
              file.metadata.localBlobID = getNewBlobID(
                file.metadata.localBlobID,
                map7,
              );
            }
          });
        }
      }),
      [
        ["characterSettings", agentIDs],
        ["promptSettings", map],
      ])) {
        if (allData[value]) {
          allData[value] = Object.fromEntries(
            Object.entries(allData[value]).map(([key, value4]) => [
              value2.get(key) || key,
              value4,
            ]),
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
          chat.character.id =
            agentIDs.get(chat.character.id) || chat.character.id;
        }
        chat.linkedPlugins?.forEach((linkedPlugin) => {
          linkedPlugin.uuid =
            pluginUUIDs.get(linkedPlugin.uuid) || linkedPlugin.uuid;
        });
        listMessageEntries(chat).forEach(({ message }) => {
          if (message.inlineCharacterInfo) {
            message.inlineCharacterInfo.id =
              agentIDs.get(message.inlineCharacterInfo.id) ||
              message.inlineCharacterInfo.id;
          }
          if (message.pluginUUID) {
            message.pluginUUID =
              pluginUUIDs.get(message.pluginUUID) || message.pluginUUID;
          }
          message.tool_calls?.forEach((tool_call) => {
            if (tool_call.pluginUUID) {
              tool_call.pluginUUID =
                pluginUUIDs.get(tool_call.pluginUUID) || tool_call.pluginUUID;
            }
          });
          if (Array.isArray(message.content)) {
            message.content.forEach((item) => {
              if (item?.type === SKILL_RESOURCE_TYPE && item.skillUUID) {
                item.skillUUID =
                  pluginUUIDs.get(item.skillUUID) || item.skillUUID;
              }
            });
          }
        });
        Object.values(chat.attachmentRegistry || {}).forEach(
          (attachmentRegistry) => {
            if (attachmentRegistry?.source?.pluginUUID) {
              attachmentRegistry.source.pluginUUID =
                pluginUUIDs.get(attachmentRegistry.source.pluginUUID) ||
                attachmentRegistry.source.pluginUUID;
            }
          },
        );
        if (data?.attachmentsFile) {
          const map7 = new Map();
          for (const localBlobAttachment of collectLocalBlobAttachments(chat)) {
            const callback4Result = getNewBlobID(
              localBlobAttachment.localBlobID,
              map7,
            );
            for (const path of [
              localBlobAttachment.path,
              localBlobAttachment.duplicateBlobPath,
            ].filter(Boolean)) {
              if (
                !ObjectPathPatcher({
                  object: chat,
                  path,
                  patch: (value) => ({
                    metadata: {
                      ...value.metadata,
                      localBlobID: callback4Result,
                    },
                  }),
                })
              )
                throw Error(
                  `Content not found for imported blob at path: ${path}`,
                );
            }
          }
        }
      });
      if (data?.attachmentsFile) {
        await loadExportArchive(data?.attachmentsFile, async (text2, value) => {
          if (text2.startsWith("attachments/")) {
            const replaced = text2
              .replace("attachments/", "")
              .replace(".blob", "");
            const blob = new Blob([value], {
              type: value.type || "application/octet-stream",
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
        await getAppStorage().setMany(
          allData.chats.map((chat) => ["CHAT_" + chat.chatID, chat]),
        );
      }
      let folderList = [];
      if (allData.folders?.length) {
        const record2 = {};
        folderList3.forEach((folder) => {
          record2[folder.id] = folder;
        });
        allData.folders.forEach((folder) => {
          record2[folder.id] = folder;
        });
        folderList = Object.values(record2);
        setFolderList(folderList);
      }
      let storedUserPrompts2 = [];
      if (allData.userPrompts?.length) {
        const record2 = {};
        storedUserPrompts.forEach((storedUserPrompt) => {
          record2[storedUserPrompt.id] = storedUserPrompt;
        });
        allData.userPrompts.forEach((userPrompt) => {
          record2[userPrompt.id] = userPrompt;
        });
        storedUserPrompts2 = Object.values(record2);
        setStoredUserPrompts(storedUserPrompts2);
      }
      let userCharacters2 = [];
      if (allData.userCharacters?.length) {
        const record2 = {};
        userCharacters.forEach((userCharacter) => {
          record2[userCharacter.id] = userCharacter;
        });
        allData.userCharacters.forEach((userCharacter) => {
          record2[userCharacter.id] = userCharacter;
        });
        userCharacters2 = Object.values(record2);
        setUserCharacters(userCharacters2);
      }
      let installedPlugins2 = [];
      if (allData.installedPlugins?.length) {
        const record2 = {};
        installedPlugins.forEach((installedPlugin) => {
          record2[installedPlugin.uuid] = installedPlugin;
        });
        allData.installedPlugins.forEach((installedPlugin) => {
          record2[installedPlugin.uuid] = installedPlugin;
        });
        installedPlugins2 = Object.values(record2);
        setInstalledPlugins(installedPlugins2);
      }
      let customModels = [];
      if (allData.customModels?.length) {
        const record2 = {};
        customModels3.forEach((customModel) => {
          record2[customModel.id] = customModel;
        });
        allData.customModels.forEach((customModel) => {
          record2[customModel.id] = customModel;
        });
        customModels = Object.values(record2);
        setCustomModels(customModels);
      }
      let userProfiles2 = [];
      if (allData.userProfiles?.length) {
        let userProfile;
        const { userProfiles } = migrateUserProfileAPIKeys(
          allData.userProfiles,
        );
        const record2 = {};
        userProfiles3.forEach((userProfile2) => {
          record2[userProfile2.id] = userProfile2;
          if (userProfile2.isCurrent) {
            userProfile = userProfile2;
          }
        });
        userProfiles.forEach((userProfile) => {
          record2[userProfile.id] = userProfile;
        });
        if (userProfile) {
          record2[userProfile.id].isCurrent = true;
        }
        userProfiles2 = Object.values(record2);
        setUserProfiles(userProfiles2);
      }
      const options = {
        customSearchEngineID: setCustomSearchEngineID,
        customSearchAPIKey: setCustomSearchAPIKey,
        userPluginSettings: (value) => {
          setUserPluginSettings((previousUserPluginSettings) => ({
            ...previousUserPluginSettings,
            ...value,
          }));
        },
        pluginPresets: (value) => {
          if (Array.isArray(value)) {
            setPluginPresets((previousPluginPresets) => [
              ...previousPluginPresets.filter(
                (previousPluginPreset) =>
                  !value.some((item2) => item2.id === previousPluginPreset.id),
              ),
              ...value,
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
        defaultModelParameters: (value) => {
          setDefaultModelParameters((previousDefaultModelParameters) => ({
            ...previousDefaultModelParameters,
            ...value,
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
        characterSettings: (value) => {
          setCharacterSettings((previousCharacterSettings) => ({
            ...previousCharacterSettings,
            ...value,
          }));
        },
        promptSettings: (value) => {
          setPromptSettings((previousPromptSettings) => ({
            ...previousPromptSettings,
            ...value,
          }));
        },
        userInstalledModelIDs: (items6) => {
          setUserInstalledModelIDs((previousUserInstalledModelIDs) =>
            Array.from(new Set([...previousUserInstalledModelIDs, ...items6])),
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
      if (items.length > 0) {
        summaryParts.push(
          CoreI18n._({
            id: "d4zItk" /* {0} attachments */,
            values: {
              0: items.length,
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
      setText(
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
      setState(IMPORT_STEP_COMPLETED);
      setFlag(!!fail?.length);
      onImportDone?.();
    } catch (error) {
      console.error(error);
      alert(i18n._(messageFWsBTs4));
    } finally {
      setFlag2(false);
    }
  };
  useEffect(() => {
    if (!open) {
      setState(IMPORT_STEP_PREPARING);
      setText("");
      setItems5([]);
      setFlag(false);
    }
  }, [open]);
  useEffect(() => {
    if (open) {
      updateFlag();
    }
  }, [open]);
  const updateFlag = async () => {
    const success = data?.success;
    if (!success || !(success.data || success.chats)) {
      setText(
        CoreI18n._({
          id: "UFFTVk" /* This is not a valid archive file or it has been corrupted. */,
        }),
      );
      setState(IMPORT_STEP_ERROR);
      return;
    }
    const allData = success.data || {
      chats: success.chats,
    };
    if (isEmptyImportData(allData)) {
      setText(
        CoreI18n._({
          id: "e50-si" /* This archive file is empty. */,
        }),
      );
      setState(IMPORT_STEP_ERROR);
      return;
    }
    try {
      setFlag2(true);
      const items6 = [];
      if (data?.attachmentsFile) {
        await loadExportArchive(data?.attachmentsFile, (text2) => {
          if (text2.startsWith("attachments/")) {
            items6.push(text2);
          }
        });
      }
      const length = allData.chats?.length || 0;
      const length2 = items6.length;
      const length3 = allData.userPrompts?.length || 0;
      const length4 = allData.userCharacters?.length || 0;
      const length5 = allData.folders?.length || 0;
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
          count: length2,
          label: CoreI18n._({
            id: "Oz2n3Y" /* Attachments */,
            values: {
              attachmentCount: length2,
            },
          }),
        },
        {
          key: "prompts",
          icon: BookmarkBookIcon,
          count: length3,
          label: CoreI18n._({
            id: "3EoXV5" /* Prompts */,
            values: {
              promptCount: length3,
            },
          }),
        },
        {
          key: "agents",
          icon: ChatbotIcon,
          count: length4,
          label: CoreI18n._({
            id: "I6Udlm" /* AI agents */,
            values: {
              agentCount: length4,
            },
          }),
        },
        {
          key: "folders",
          icon: FolderIcon,
          count: length5,
          label: CoreI18n._({
            id: "WIzrtH" /* Folders */,
            values: {
              folderCount: length5,
            },
          }),
        },
      ].filter((item) => item.count > 0);
      if (filtered.length > 0) {
        setItems5(filtered);
        setState(IMPORT_STEP_CONFIRM);
        return;
      }
    } finally {
      setFlag2(false);
    }
  };
  const className = "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end";
  const className2 = "w-full sm:w-auto";
  const matches = state === IMPORT_STEP_CONFIRM;
  return (
    <ImportDataDialogView
      open={open}
      setOpen={setOpen}
      matches={matches}
      ec2={state}
      ex2={flag2}
      er2={text}
      filtered={filtered}
      i18n={i18n}
      data={data}
      em2={flag}
      containerClassName={className}
      themedButtonClassName={className2}
      handleThemedButtonClick={handleThemedButtonClick}
    />
  );
}
