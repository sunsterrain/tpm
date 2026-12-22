import { SettingsDataCalculateButton } from "./DataSettingsViews/SettingsDataCalculateButton.jsx";
import {
  useFolderList,
  useKeyboardShortcuts,
  useDefaultModel,
  useDefaultSystemMessage,
  useStreaming2,
  useAutomaticTitle2,
  useSuggestKeywords,
  useSearchEngine2,
  useUserProfiles,
  useCustomModels,
  useLatestSeenUpdate,
  useHiddenButtons,
  useActionButtonsLabel,
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  useUserPluginSettings,
  usePluginPresets,
  useCharacterSettings,
  usePromptSettings,
  useUserInstalledModelIDs,
  useExportSelections,
} from "../SettingsPanel.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import { useHostedUser } from "../account/HostedUserProvider.jsx";
import { useDefaultModelParameterSettings } from "../providers/DefaultModelParametersHook.jsx";
import {
  keyboardShortcuts as ChatUtilities_keyboardShortcuts,
  defaultModelId,
  defaultSystemPrompt,
  defaultUnpinnedActions,
  suggestedModelIds,
} from "../ChatUtilities.jsx";
import { useInstalledPlugins } from "../plugins/InstalledPluginsHook.jsx";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
import { useStoredUserPrompts } from "../state/SyncResponseParser.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { useLingui } from "@lingui/react";
import * as React from "react";
import "object-sizeof";
import "fast-json-stable-stringify";
export const DataSettings = ({
  userDataStoreRef,
  title = CoreI18n._({
    id: "dPIVSq",
  }),
  onImportData,
  allowImportFromOpenAI,
  onViewArchivedChats,
}) => {
  let chatRuntimeContext = useChatRuntimeContext(),
    { i18n } = useLingui(),
    [list, value] = useStoredUserPrompts([]),
    [state, setState] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [record, setRecord] = React.useState({
      chats: [],
      folders: [],
      userPrompts: [],
      userCharacters: [],
    }),
    [list2, value2] = useUserCharacters(null),
    [folderList, setFolderList] = useFolderList([]),
    [list3, value3] = useInstalledPlugins(null),
    [keyboardShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(
      ChatUtilities_keyboardShortcuts,
    ),
    [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId),
    [defaultSystemMessage, setDefaultSystemMessage] =
      useDefaultSystemMessage(defaultSystemPrompt),
    { defaultModelParameters } = useDefaultModelParameterSettings(),
    [streaming2, setStreaming2] = useStreaming2(true),
    [automaticTitle2, setAutomaticTitle2] = useAutomaticTitle2(true),
    [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true),
    [searchEngine2, setSearchEngine2] = useSearchEngine2("google"),
    [userProfiles, setUserProfiles] = useUserProfiles([]),
    [customModels, setCustomModels] = useCustomModels([]),
    [latestSeenUpdate, setLatestSeenUpdate] = useLatestSeenUpdate(),
    [hiddenButtons, setHiddenButtons] = useHiddenButtons(
      defaultUnpinnedActions,
    ),
    [actionButtonsLabel, setActionButtonsLabel] = useActionButtonsLabel(true),
    [customSearchEngineID, setCustomSearchEngineID] =
      useCustomSearchEngineID(""),
    [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey(""),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    [pluginPresets] = usePluginPresets([]),
    [characterSettings, setCharacterSettings] = useCharacterSettings({}),
    [promptSettings, setPromptSettings] = usePromptSettings({}),
    [userInstalledModelIDs] = useUserInstalledModelIDs(suggestedModelIds),
    [flag2, setFlag2] = React.useState(false),
    [text, setText] = React.useState(""),
    [exportSelections, setExportSelections] = useExportSelections({
      chats: true,
      folders: true,
      characters: true,
      prompts: true,
      attachments: true,
    }),
    [flag3, setFlag3] = React.useState(false),
    [flag4, setFlag4] = React.useState(false),
    [state2, setState2] = React.useState(null),
    [flag5, setFlag5] = React.useState(false),
    [flag6, setFlag6] = React.useState(false),
    [items, setItems] = React.useState([]),
    [text2, setText2] = React.useState(""),
    [text3, setText3] = React.useState(""),
    { clearAllLocalData } = useHostedUser(),
    callback = async () => {
      let items2 = await userDataStoreRef.current.getAllChats({
        withArchived: true,
      });
      return {
        chats: await chatStorage.getChatsByIDs(items2.map((item) => item.id)),
        folders: folderList,
        userPrompts: list,
        userCharacters: list2,
        installedPlugins: list3,
        keyboardShortcuts,
        defaultModel,
        defaultSystemMessage,
        defaultModelParameters,
        streaming: streaming2,
        automaticTitle: automaticTitle2,
        suggestKeywords,
        searchEngine: searchEngine2,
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
    },
    helper = async () => {
      setRecord(await callback());
      setState(true);
      setFlag(false);
    },
    total = record.chats.reduce(
      (accumulator, item) => accumulator + (item?.messages?.length || 0),
      0,
    ),
    items3 = [];
  list.length > 0 &&
    items3.push(
      `<b>${CoreI18n._({
        id: "YVY9Iw",
        values: {
          0: list.length,
        },
      })}</b>`,
    );
  list3?.length > 0 &&
    items3.push(
      `<b>${CoreI18n._({
        id: "yxF19Y",
        values: {
          0: list3.length,
        },
      })}</b>`,
    );
  customModels.length > 0 &&
    items3.push(
      `<b>${CoreI18n._({
        id: "ao4ihU",
        values: {
          0: customModels.length,
        },
      })}</b>`,
    );
  list2?.length > 0 &&
    items3.push(
      `<b>${CoreI18n._({
        id: "WOnzNW",
        values: {
          0: list2.length,
        },
      })}</b>`,
    );
  folderList.length > 0 &&
    items3.push(
      `<b>${CoreI18n._({
        id: "Ftz_t9",
        values: {
          0: folderList.length,
        },
      })}</b>`,
    );
  items3.push(
    CoreI18n._({
      id: "FFdlNU",
      values: {
        0: record.chats.length,
        1: record.chats.filter((chat) => chat.archivedAt).length,
        messagesCount: total,
      },
    }),
  );
  return (
    <SettingsDataCalculateButton
      title={title}
      x={state}
      eP={items3}
      g={setFlag}
      eD={helper}
      p={flag}
      eg={setFlag3}
      eC={flag6}
      eS={setFlag6}
      eM={setText2}
      onImportData={onImportData}
      i18n={i18n}
      eu={setFlag2}
      allowImportFromOpenAI={allowImportFromOpenAI}
      ej={setFlag4}
      eb={flag4}
      eL={text3}
      ef={flag3}
      exportSelections={exportSelections}
      setExportSelections={setExportSelections}
      eA={setItems}
      eI={setText3}
      eT={callback}
      ew={setState2}
      d={chatRuntimeContext}
      ev={state2}
      eO={setFlag5}
      ek={flag5}
      e_={items}
      ec={flag2}
      ex={text}
      em={setText}
      clearAllLocalData={clearAllLocalData}
      eE={text2}
      onViewArchivedChats={onViewArchivedChats}
    />
  );
};
