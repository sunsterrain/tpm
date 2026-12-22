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
import { useState } from "react";
import "object-sizeof";
import "fast-json-stable-stringify";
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
  const [list, setStoredUserPrompts] = useStoredUserPrompts([]);
  const [state, setState] = useState(null);
  const [isP, setFlag] = useState(false);
  const [storedData, setStoredData] = useState({
    chats: [],
    folders: [],
    userPrompts: [],
    userCharacters: [],
  });
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [folderList, setFolderList] = useFolderList([]);
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const [keyboardShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(
    ChatUtilities_keyboardShortcuts,
  );
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage, setDefaultSystemMessage] =
    useDefaultSystemMessage(defaultSystemPrompt);
  const { defaultModelParameters } = useDefaultModelParameterSettings();
  const [streaming, setStreaming] = useStreaming2(true);
  const [automaticTitle, setAutomaticTitle] = useAutomaticTitle2(true);
  const [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true);
  const [searchEngine, setSearchEngine] = useSearchEngine2("google");
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const [customModels, setCustomModels] = useCustomModels([]);
  const [latestSeenUpdate, setLatestSeenUpdate] = useLatestSeenUpdate();
  const [hiddenButtons, setHiddenButtons] = useHiddenButtons(
    defaultUnpinnedActions,
  );
  const [actionButtonsLabel, setActionButtonsLabel] =
    useActionButtonsLabel(true);
  const [customSearchEngineID, setCustomSearchEngineID] =
    useCustomSearchEngineID("");
  const [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey("");
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const [pluginPresets] = usePluginPresets([]);
  const [characterSettings, setCharacterSettings] = useCharacterSettings({});
  const [promptSettings, setPromptSettings] = usePromptSettings({});
  const [userInstalledModelIDs] = useUserInstalledModelIDs(suggestedModelIds);
  const [flag2, setFlag2] = useState(false);
  const [text, setText] = useState("");
  const [exportSelections, setExportSelections] = useExportSelections({
    chats: true,
    folders: true,
    characters: true,
    prompts: true,
    attachments: true,
  });
  const [flag3, setFlag3] = useState(false);
  const [flag4, setFlag4] = useState(false);
  const [state2, setState2] = useState(null);
  const [flag5, setFlag5] = useState(false);
  const [flag6, setFlag6] = useState(false);
  const [items, setItems] = useState([]);
  const [text2, setText2] = useState("");
  const [text3, setText3] = useState("");
  const { clearAllLocalData } = useHostedUser();
  const countStoredData = async () => {
    const allChats = await userDataStoreRef.current.getAllChats({
      withArchived: true,
    });
    return {
      chats: await chatStorage.getChatsByIDs(allChats.map((chat) => chat.id)),
      folders: folderList,
      userPrompts: list,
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
    setState(true);
    setFlag(false);
  };
  const total = storedData.chats.reduce(
    (accumulator, chat) => accumulator + (chat?.messages?.length || 0),
    0,
  );
  const items3 = [];
  if (list.length > 0) {
    items3.push(
      `<b>${CoreI18n._({
        id: "YVY9Iw" /* {0} saved prompts */,
        values: {
          0: list.length,
        },
      })}</b>`,
    );
  }
  if (installedPlugins?.length > 0) {
    items3.push(
      `<b>${CoreI18n._({
        id: "yxF19Y" /* {0} plugins */,
        values: {
          0: installedPlugins.length,
        },
      })}</b>`,
    );
  }
  if (customModels.length > 0) {
    items3.push(
      `<b>${CoreI18n._({
        id: "ao4ihU" /* {0} custom models */,
        values: {
          0: customModels.length,
        },
      })}</b>`,
    );
  }
  if (userCharacters?.length > 0) {
    items3.push(
      `<b>${CoreI18n._({
        id: "WOnzNW" /* {0} agents */,
        values: {
          0: userCharacters.length,
        },
      })}</b>`,
    );
  }
  if (folderList.length > 0) {
    items3.push(
      `<b>${CoreI18n._({
        id: "Ftz_t9" /* {0} folders */,
        values: {
          0: folderList.length,
        },
      })}</b>`,
    );
  }
  items3.push(
    CoreI18n._({
      id: "FFdlNU" /* <b>{0} chats</b> ({1} archived) with <b>{messagesCount} messages</b> on this device. */,
      values: {
        0: storedData.chats.length,
        1: storedData.chats.filter((chat) => chat.archivedAt).length,
        messagesCount: total,
      },
    }),
  );
  return (
    <SettingsDataCalculateButton
      title={title}
      x={state}
      eP={items3}
      setFlag={setFlag}
      refreshStoredData={refreshStoredData}
      p={isP}
      setFlag2={setFlag3}
      eC={flag6}
      setFlag3={setFlag6}
      setText={setText2}
      onImportData={onImportData}
      i18n={i18n}
      setFlag4={setFlag2}
      allowImportFromOpenAI={allowImportFromOpenAI}
      setFlag5={setFlag4}
      eb2={flag4}
      eL={text3}
      ef2={flag3}
      exportSelections={exportSelections}
      setExportSelections={setExportSelections}
      setItems={setItems}
      setText2={setText3}
      countStoredData={countStoredData}
      setState={setState2}
      d={chatRuntimeContext}
      ev2={state2}
      setFlag6={setFlag5}
      ek2={flag5}
      e_2={items}
      ec2={flag2}
      ex2={text}
      setText3={setText}
      clearAllLocalData={clearAllLocalData}
      eE={text2}
      onViewArchivedChats={onViewArchivedChats}
    />
  );
};
