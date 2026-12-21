import { renderSettingsDataCalculateButton } from "./DataSettingsViews/SettingsDataCalculateButton.jsx";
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
import { DefaultModelParametersHook } from "../providers/DefaultModelParametersHook.jsx";
import {
  keyboardShortcuts as ChatUtilities_keyboardShortcuts,
  defaultModelId,
  defaultSystemPrompt,
  defaultUnpinnedActions,
  suggestedModelIds,
} from "../ChatUtilities.jsx";
import { InstalledPluginsHook } from "../plugins/InstalledPluginsHook.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { SyncResponseParser } from "../state/SyncResponseParser.jsx";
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
  let d = useChatRuntimeContext(),
    { i18n } = useLingui(),
    [c, u] = SyncResponseParser([]),
    [x, m] = React.useState(null),
    [p, g] = React.useState(false),
    [b, j] = React.useState({
      chats: [],
      folders: [],
      userPrompts: [],
      userCharacters: [],
    }),
    [v, y] = UserCharactersHook(null),
    [folderList, setFolderList] = useFolderList([]),
    [k, O] = InstalledPluginsHook(null),
    [keyboardShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(
      ChatUtilities_keyboardShortcuts,
    ),
    [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId),
    [defaultSystemMessage, setDefaultSystemMessage] =
      useDefaultSystemMessage(defaultSystemPrompt),
    { defaultModelParameters } = DefaultModelParametersHook(),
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
    [ec, eu] = React.useState(false),
    [ex, em] = React.useState(""),
    [exportSelections, setExportSelections] = useExportSelections({
      chats: true,
      folders: true,
      characters: true,
      prompts: true,
      attachments: true,
    }),
    [ef, eg] = React.useState(false),
    [eb, ej] = React.useState(false),
    [ev, ew] = React.useState(null),
    [ek, eO] = React.useState(false),
    [eC, eS] = React.useState(false),
    [e_, eA] = React.useState([]),
    [eE, eM] = React.useState(""),
    [eL, eI] = React.useState(""),
    { clearAllLocalData } = useHostedUser(),
    eT = async () => {
      let t = await userDataStoreRef.current.getAllChats({
        withArchived: true,
      });
      return {
        chats: await chatStorage.getChatsByIDs(t.map((e) => e.id)),
        folders: folderList,
        userPrompts: c,
        userCharacters: v,
        installedPlugins: k,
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
    eD = async () => {
      j(await eT());
      m(true);
      g(false);
    },
    eF = b.chats.reduce((e, t) => e + (t?.messages?.length || 0), 0),
    eP = [];
  c.length > 0 &&
    eP.push(
      `<b>${CoreI18n._({
        id: "YVY9Iw",
        values: {
          0: c.length,
        },
      })}</b>`,
    );
  k?.length > 0 &&
    eP.push(
      `<b>${CoreI18n._({
        id: "yxF19Y",
        values: {
          0: k.length,
        },
      })}</b>`,
    );
  customModels.length > 0 &&
    eP.push(
      `<b>${CoreI18n._({
        id: "ao4ihU",
        values: {
          0: customModels.length,
        },
      })}</b>`,
    );
  v?.length > 0 &&
    eP.push(
      `<b>${CoreI18n._({
        id: "WOnzNW",
        values: {
          0: v.length,
        },
      })}</b>`,
    );
  folderList.length > 0 &&
    eP.push(
      `<b>${CoreI18n._({
        id: "Ftz_t9",
        values: {
          0: folderList.length,
        },
      })}</b>`,
    );
  eP.push(
    CoreI18n._({
      id: "FFdlNU",
      values: {
        0: b.chats.length,
        1: b.chats.filter((e) => e.archivedAt).length,
        messagesCount: eF,
      },
    }),
  );
  return renderSettingsDataCalculateButton({
    title,
    x,
    eP,
    g,
    eD,
    p,
    eg,
    eC,
    eS,
    eM,
    onImportData,
    i18n,
    eu,
    allowImportFromOpenAI,
    ej,
    eb,
    eL,
    ef,
    exportSelections,
    setExportSelections,
    eA,
    eI,
    eT,
    ew,
    d,
    ev,
    eO,
    ek,
    e_,
    ec,
    ex,
    em,
    clearAllLocalData,
    eE,
    onViewArchivedChats,
  });
};
