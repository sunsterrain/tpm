import { FolderIcon } from "../icons/FolderIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { ObjectPathPatcher } from "../ui/ObjectPathPatcher.jsx";
import { ImportDataDialogView } from "./ImportDataDialogViews/ImportDataDialog.jsx";
import * as React from "react";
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
import { BookmarkBookIcon } from "../ChatStorage.jsx";
import { PaperclipIcon } from "../ChatStorage.jsx";
import { getAppStorage } from "../Storage.jsx";
import { saveBlob } from "../ChatStorage.jsx";
import { loadExportArchive } from "../ChatUtilities.jsx";
import { SKILL_RESOURCE_TYPE } from "../state/ApplicationConstants.jsx";
import {
  listMessageEntries,
  collectLocalBlobAttachments,
} from "../ChatStorage.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { DefaultModelParametersHook } from "../providers/DefaultModelParametersHook.jsx";
import {
  keyboardShortcuts,
  defaultModelId,
  defaultSystemPrompt,
  defaultUnpinnedActions,
  suggestedModelIds,
  cloneValue,
  createShortId,
  migrateUserProfileAPIKeys,
} from "../ChatUtilities.jsx";
import { InstalledPluginsHook } from "../plugins/InstalledPluginsHook.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { SyncResponseParser } from "../state/SyncResponseParser.jsx";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
export function ImportDataDialog({ open, setOpen, data, onImportDone }) {
  let [items, setItems] = React.useState([]),
    { i18n } = useLingui(),
    [items2, callback] = SyncResponseParser([]),
    [items3, callback2] = UserCharactersHook(null),
    [folderList3, setFolderList3] = useFolderList3([]),
    [items4, callback3] = InstalledPluginsHook(null),
    [keyboardShortcuts7, setKeyboardShortcuts7] =
      useKeyboardShortcuts7(keyboardShortcuts),
    [defaultModel2, setDefaultModel2] = useDefaultModel2(defaultModelId),
    [defaultSystemMessage2, setDefaultSystemMessage2] =
      useDefaultSystemMessage2(defaultSystemPrompt),
    { setDefaultModelParameters } = DefaultModelParametersHook(),
    [streaming2, setStreaming2] = useStreaming2(true),
    [automaticTitle2, setAutomaticTitle2] = useAutomaticTitle2(true),
    [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true),
    [searchEngine2, setSearchEngine2] = useSearchEngine2("google"),
    [userProfiles3, setUserProfiles3] = useUserProfiles3([]),
    [customModels3, setCustomModels3] = useCustomModels3([]),
    [hiddenButtons2, setHiddenButtons2] = useHiddenButtons2(
      defaultUnpinnedActions,
    ),
    [actionButtonsLabel, setActionButtonsLabel] = useActionButtonsLabel(true),
    [customSearchEngineID, setCustomSearchEngineID] =
      useCustomSearchEngineID(""),
    [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey(""),
    [userPluginSettings3, setUserPluginSettings3] = useUserPluginSettings3({}),
    [pluginPresets2, setPluginPresets2] = usePluginPresets2([]),
    [characterSettings3, setCharacterSettings3] = useCharacterSettings3({}),
    [promptSettings2, setPromptSettings2] = usePromptSettings2({}),
    [userInstalledModelIDs, setUserInstalledModelIDs] =
      useUserInstalledModelIDs(suggestedModelIds),
    [text, setText] = React.useState(""),
    [items5, setItems5] = React.useState([]),
    [state, setState] = React.useState(IMPORT_STEP_PREPARING),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    helper = async () => {
      try {
        let success = data?.success,
          record = cloneValue(
            success.data || {
              chats: success.chats,
            },
          );
        if (isEmptyImportData(record)) return;
        setFlag2(true);
        let map = new Map(),
          map2 = new Map(),
          map3 = new Map(),
          map4 = new Map(),
          map5 = new Map(),
          map6 = new Map(),
          callback4 = (localBlobID, map7) => {
            if (!map7.has(localBlobID)) {
              let uuidv4Result = uuidv4();
              map7.set(localBlobID, uuidv4Result);
              let items6 = map6.get(localBlobID) || [];
              items6.push(uuidv4Result);
              map6.set(localBlobID, items6);
            }
            return map7.get(localBlobID);
          };
        for (let [value, value2] of (record.userPrompts?.forEach(
          (userPrompt) => {
            let text2 = "pr-" + uuidv4();
            map.set(userPrompt.id, text2);
            userPrompt.id = text2;
            userPrompt.syncedAt = null;
            delete userPrompt.deletedAt;
          },
        ),
        (record.userCharacters || []).forEach((item) => {
          let text2 = "a-" + uuidv4();
          map2.set(item.id, text2);
          item.id = text2;
          item.syncedAt = null;
          delete item.deletedAt;
        }),
        record.folders?.forEach((folder) => {
          let uuidv4Result = uuidv4();
          map3.set(folder.id, uuidv4Result);
          folder.id = uuidv4Result;
          folder.syncedAt = null;
          delete folder.deletedAt;
        }),
        record.installedPlugins?.forEach((installedPlugin) => {
          let uuidv4Result = uuidv4();
          map4.set(installedPlugin.uuid, uuidv4Result);
          map5.set(installedPlugin.id, uuidv4Result);
          !installedPlugin.sourceUUID &&
            BuiltInPluginCatalog.some(
              (item) => item.uuid === installedPlugin.uuid,
            ) &&
            (installedPlugin.sourceUUID = installedPlugin.uuid);
          installedPlugin.uuid = uuidv4Result;
          installedPlugin.syncedAt = null;
          delete installedPlugin.deletedAt;
          if (data?.attachmentsFile && installedPlugin.skill?.localBlobID) {
            installedPlugin.skill.localBlobID = callback4(
              installedPlugin.skill.localBlobID,
              new Map(),
            );
            delete installedPlugin.skill.sync;
          }
        }),
        record.userCharacters?.forEach((userCharacter) => {
          Object.values(userCharacter.assignedPlugins || {}).forEach((item) => {
            if (!item) return;
            let value3 = item.uuid ? map4.get(item.uuid) : map5.get(item.id);
            value3 && (item.uuid = value3);
          });
          if (data?.attachmentsFile) {
            let map7 = new Map();
            userCharacter.trainingFiles?.forEach((trainingFile) => {
              trainingFile.metadata?.localBlobID &&
                (trainingFile.metadata.localBlobID = callback4(
                  trainingFile.metadata.localBlobID,
                  map7,
                ));
            });
          }
        }),
        record.folders?.forEach((folder) => {
          folder.parentID = map3.get(folder.parentID) || folder.parentID;
          folder.settings?.assignedAgentID &&
            (folder.settings.assignedAgentID =
              map2.get(folder.settings.assignedAgentID) ||
              folder.settings.assignedAgentID);
          if (data?.attachmentsFile) {
            let map7 = new Map();
            folder.settings?.files?.forEach((item) => {
              item.metadata?.localBlobID &&
                (item.metadata.localBlobID = callback4(
                  item.metadata.localBlobID,
                  map7,
                ));
            });
          }
        }),
        [
          ["characterSettings", map2],
          ["promptSettings", map],
        ]))
          record[value] &&
            (record[value] = Object.fromEntries(
              Object.entries(record[value]).map(([value3, value4]) => [
                value2.get(value3) || value3,
                value4,
              ]),
            ));
        Array.isArray(record.pluginPresets) &&
          record.pluginPresets.forEach((pluginPreset) => {
            pluginPreset.id = uuidv4();
            pluginPreset.pluginUUIDs = pluginPreset.pluginUUIDs?.map(
              (pluginUUID) => map4.get(pluginUUID) || pluginUUID,
            );
          });
        record.chats?.forEach((chat) => {
          let shortId = createShortId();
          chat.id = shortId;
          chat.chatID = shortId;
          chat.syncedAt = null;
          delete chat.deletedAt;
          delete chat.syncMetadata;
          delete chat.savedControllerState;
          chat.folderID = map3.get(chat.folderID) || chat.folderID;
          chat.character &&
            (chat.character.id =
              map2.get(chat.character.id) || chat.character.id);
          chat.linkedPlugins?.forEach((linkedPlugin) => {
            linkedPlugin.uuid =
              map4.get(linkedPlugin.uuid) || linkedPlugin.uuid;
          });
          listMessageEntries(chat).forEach(({ message }) => {
            message.inlineCharacterInfo &&
              (message.inlineCharacterInfo.id =
                map2.get(message.inlineCharacterInfo.id) ||
                message.inlineCharacterInfo.id);
            message.pluginUUID &&
              (message.pluginUUID =
                map4.get(message.pluginUUID) || message.pluginUUID);
            message.tool_calls?.forEach((tool_call) => {
              tool_call.pluginUUID &&
                (tool_call.pluginUUID =
                  map4.get(tool_call.pluginUUID) || tool_call.pluginUUID);
            });
            Array.isArray(message.content) &&
              message.content.forEach((item) => {
                item?.type === SKILL_RESOURCE_TYPE &&
                  item.skillUUID &&
                  (item.skillUUID = map4.get(item.skillUUID) || item.skillUUID);
              });
          });
          Object.values(chat.attachmentRegistry || {}).forEach((item) => {
            item?.source?.pluginUUID &&
              (item.source.pluginUUID =
                map4.get(item.source.pluginUUID) || item.source.pluginUUID);
          });
          if (data?.attachmentsFile) {
            let map7 = new Map();
            for (let item of collectLocalBlobAttachments(chat)) {
              let callback4Result = callback4(item.localBlobID, map7);
              for (let item2 of [item.path, item.duplicateBlobPath].filter(
                Boolean,
              ))
                if (
                  !ObjectPathPatcher({
                    object: chat,
                    path: item2,
                    patch: (value) => ({
                      metadata: {
                        ...value.metadata,
                        localBlobID: callback4Result,
                      },
                    }),
                  })
                )
                  throw Error(
                    `Content not found for imported blob at path: ${item2}`,
                  );
            }
          }
        });
        data?.attachmentsFile &&
          (await loadExportArchive(
            data?.attachmentsFile,
            async (text2, value) => {
              if (text2.startsWith("attachments/")) {
                let replaced = text2
                    .replace("attachments/", "")
                    .replace(".blob", ""),
                  blob = new Blob([value], {
                    type: value.type || "application/octet-stream",
                  });
                for (let item of map6.get(replaced) || [uuidv4()])
                  await saveBlob({
                    blob: blob,
                    id: item,
                  });
              }
            },
          ));
        record.chats?.length > 0 &&
          (await getAppStorage().setMany(
            record.chats.map((chat) => ["CHAT_" + chat.chatID, chat]),
          ));
        let items7 = [];
        if (record.folders?.length) {
          let record2 = {};
          folderList3.forEach((item) => {
            record2[item.id] = item;
          });
          record.folders.forEach((folder) => {
            record2[folder.id] = folder;
          });
          items7 = Object.values(record2);
          setFolderList3(items7);
        }
        let items8 = [];
        if (record.userPrompts?.length) {
          let record2 = {};
          items2.forEach((item) => {
            record2[item.id] = item;
          });
          record.userPrompts.forEach((userPrompt) => {
            record2[userPrompt.id] = userPrompt;
          });
          items8 = Object.values(record2);
          callback(items8);
        }
        let items9 = [];
        if (record.userCharacters?.length) {
          let record2 = {};
          items3.forEach((item) => {
            record2[item.id] = item;
          });
          record.userCharacters.forEach((userCharacter) => {
            record2[userCharacter.id] = userCharacter;
          });
          items9 = Object.values(record2);
          callback2(items9);
        }
        let items10 = [];
        if (record.installedPlugins?.length) {
          let record2 = {};
          items4.forEach((item) => {
            record2[item.uuid] = item;
          });
          record.installedPlugins.forEach((installedPlugin) => {
            record2[installedPlugin.uuid] = installedPlugin;
          });
          items10 = Object.values(record2);
          callback3(items10);
        }
        let items11 = [];
        if (record.customModels?.length) {
          let record2 = {};
          customModels3.forEach((item) => {
            record2[item.id] = item;
          });
          record.customModels.forEach((customModel) => {
            record2[customModel.id] = customModel;
          });
          items11 = Object.values(record2);
          setCustomModels3(items11);
        }
        let items12 = [];
        if (record.userProfiles?.length) {
          let value,
            { userProfiles } = migrateUserProfileAPIKeys(record.userProfiles),
            record2 = {};
          userProfiles3.forEach((item) => {
            record2[item.id] = item;
            item.isCurrent && (value = item);
          });
          userProfiles.forEach((userProfile) => {
            record2[userProfile.id] = userProfile;
          });
          value && (record2[value.id].isCurrent = true);
          items12 = Object.values(record2);
          setUserProfiles3(items12);
        }
        let options = {
          customSearchEngineID: setCustomSearchEngineID,
          customSearchAPIKey: setCustomSearchAPIKey,
          userPluginSettings: (value) => {
            setUserPluginSettings3((previousUserPluginSettings3) => ({
              ...previousUserPluginSettings3,
              ...value,
            }));
          },
          pluginPresets: (value) => {
            Array.isArray(value) &&
              setPluginPresets2((previousPluginPresets2) => [
                ...previousPluginPresets2.filter(
                  (item) => !value.some((item2) => item2.id === item.id),
                ),
                ...value,
              ]);
          },
          hiddenButtons: setHiddenButtons2,
          actionButtonsLabel: setActionButtonsLabel,
          streaming: setStreaming2,
          automaticTitle: setAutomaticTitle2,
          suggestKeywords: setSuggestKeywords,
          searchEngine: setSearchEngine2,
          defaultModel: setDefaultModel2,
          defaultSystemMessage: setDefaultSystemMessage2,
          defaultModelParameters: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              ...value,
            }));
          },
          defaultTemperature: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              temperature: value,
            }));
          },
          defaultPresencePenalty: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              presencePenalty: value,
            }));
          },
          defaultFrequencyPenalty: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              frequencyPenalty: value,
            }));
          },
          defaultTopP: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              topP: value,
            }));
          },
          defaultTopK: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              topK: value,
            }));
          },
          defaultMaxTokens: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              maxTokens: value,
            }));
          },
          defaultSafetySettings: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              safetySettings: value,
            }));
          },
          defaultPromptCachingEnabled: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              promptCachingEnabled: value,
            }));
          },
          defaultContextLimit: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              contextLimit: value,
            }));
          },
          defaultReasoningEffort: (value) => {
            setDefaultModelParameters((previousDefaultModelParameters) => ({
              ...previousDefaultModelParameters,
              reasoningEffort: value,
            }));
          },
          keyboardShortcuts: setKeyboardShortcuts7,
          characterSettings: (value) => {
            setCharacterSettings3((previousCharacterSettings3) => ({
              ...previousCharacterSettings3,
              ...value,
            }));
          },
          promptSettings: (value) => {
            setPromptSettings2((previousPromptSettings2) => ({
              ...previousPromptSettings2,
              ...value,
            }));
          },
          userInstalledModelIDs: (items6) => {
            setUserInstalledModelIDs((previousUserInstalledModelIDs) =>
              Array.from(
                new Set([...previousUserInstalledModelIDs, ...items6]),
              ),
            );
          },
        };
        Object.keys(record).forEach((item) => {
          options[item] && options[item](record[item]);
        });
        let items13 = [];
        record.chats?.length &&
          items13.push(
            CoreI18n._({
              id: "iwKytO",
              values: {
                0: record.chats.length,
              },
            }),
          );
        items.length > 0 &&
          items13.push(
            CoreI18n._({
              id: "d4zItk",
              values: {
                0: items.length,
              },
            }),
          );
        record.userPrompts?.length &&
          items13.push(
            CoreI18n._({
              id: "83la_n",
              values: {
                0: record.userPrompts.length,
              },
            }),
          );
        record.userCharacters?.length &&
          items13.push(
            CoreI18n._({
              id: "5AxCxL",
              values: {
                0: record.userCharacters.length,
              },
            }),
          );
        record.installedPlugins?.length &&
          items13.push(
            CoreI18n._({
              id: "yxF19Y",
              values: {
                0: record.installedPlugins.length,
              },
            }),
          );
        record.customModels?.length &&
          items13.push(
            CoreI18n._({
              id: "ao4ihU",
              values: {
                0: record.customModels.length,
              },
            }),
          );
        record.folders?.length &&
          items13.push(
            CoreI18n._({
              id: "Ftz_t9",
              values: {
                0: record.folders.length,
              },
            }),
          );
        record.userProfiles?.length &&
          items13.push(
            CoreI18n._({
              id: "WngjJs",
              values: {
                0: record.userProfiles.length,
              },
            }),
          );
        let fail = data?.fail;
        setText(
          [
            CoreI18n._({
              id: "Bbn1qh",
              values: {
                0: items13.join(", "),
              },
            }),
            fail?.length &&
              CoreI18n._({
                id: "CoiZM-",
                values: {
                  0: fail.length,
                },
              }),
            CoreI18n._({
              id: "gqbLFw",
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
  React.useEffect(() => {
    if (!open) {
      setState(IMPORT_STEP_PREPARING);
      setText("");
      setItems5([]);
      setFlag(false);
    }
  }, [open]);
  React.useEffect(() => {
    open && callback5();
  }, [open]);
  let callback5 = async () => {
      let success = data?.success;
      if (!success || !(success.data || success.chats)) {
        setText(
          CoreI18n._({
            id: "UFFTVk",
          }),
        );
        setState(IMPORT_STEP_ERROR);
        return;
      }
      let data2 = success.data || {
        chats: success.chats,
      };
      if (isEmptyImportData(data2)) {
        setText(
          CoreI18n._({
            id: "e50-si",
          }),
        );
        setState(IMPORT_STEP_ERROR);
        return;
      }
      try {
        setFlag2(true);
        let items6 = [];
        data?.attachmentsFile &&
          (await loadExportArchive(data?.attachmentsFile, (text2) => {
            text2.startsWith("attachments/") && items6.push(text2);
          }));
        let length = data2.chats?.length || 0,
          length2 = items6.length,
          length3 = data2.userPrompts?.length || 0,
          length4 = data2.userCharacters?.length || 0,
          length5 = data2.folders?.length || 0,
          filtered = [
            {
              key: "chats",
              icon: ChatSearchIcon,
              count: length,
              label: CoreI18n._({
                id: "TW0x6g",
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
                id: "Oz2n3Y",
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
                id: "3EoXV5",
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
                id: "I6Udlm",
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
                id: "WIzrtH",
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
    },
    text3 = "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
    text4 = "w-full sm:w-auto",
    matches = state === IMPORT_STEP_CONFIRM;
  return (
    <ImportDataDialogView
      open={open}
      setOpen={setOpen}
      ev={matches}
      ec={state}
      ex={flag2}
      er={text}
      eo={items5}
      i18n={i18n}
      data={data}
      em={flag}
      eb={text3}
      ej={text4}
      ef={helper}
    />
  );
}
