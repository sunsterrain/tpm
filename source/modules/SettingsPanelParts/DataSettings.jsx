import { renderSettingsDataCalculateButton } from "./DataSettingsViews/SettingsDataCalculateButton.jsx";
import { eR, ChatRuntimeContextApi, LinguiReact, SyncResponseParserSection1, UserCharactersHookApi, useFolderList, InstalledPluginsHookApi, useKeyboardShortcuts, ChatUtilitiesApi, useDefaultModel, useDefaultSystemMessage, DefaultModelParametersHookApi, useStreaming2, useAutomaticTitle2, useSuggestKeywords, useSearchEngine2, useUserProfiles, useCustomModels, useLatestSeenUpdate, useHiddenButtons, useActionButtonsLabel, useCustomSearchEngineID, useCustomSearchAPIKey, useUserPluginSettings, usePluginPresets, useCharacterSettings, usePromptSettings, useUserInstalledModelIDs, useExportSelections, HostedUserProviderApi, ChatStorageSection17, LoadingSpinnerApi, ReactIconsMediumPackApi, ChatUtilitiesSection2, e7, tj, tv, DateFns, eQ, ChatStorageSection8, ty, PresignedResourceFetchApi, ObjectPathPatcherApi, e3, SettingsArchivedChatsViewButtonView } from "../SettingsPanel.jsx";
import * as React from "react";
import * as ObjectSizeof from "object-sizeof";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
export const DataSettings = ({
  userDataStoreRef,
  title = eR.f._({
    id: "dPIVSq"
  }),
  onImportData,
  allowImportFromOpenAI,
  onViewArchivedChats
}) => {
  let d = (0, ChatRuntimeContextApi.s)(),
    {
      i18n
    } = (0, LinguiReact.z)(),
    [c, u] = (0, SyncResponseParserSection1.f)([]),
    [x, m] = (0, React.useState)(null),
    [p, g] = (0, React.useState)(false),
    [b, j] = (0, React.useState)({
      chats: [],
      folders: [],
      userPrompts: [],
      userCharacters: []
    }),
    [v, y] = (0, UserCharactersHookApi.f)(null),
    [folderList, setFolderList] = useFolderList([]),
    [k, O] = (0, InstalledPluginsHookApi.f)(null),
    [keyboardShortcuts, setKeyboardShortcuts] = useKeyboardShortcuts(ChatUtilitiesApi.keyboardShortcuts),
    [defaultModel, setDefaultModel] = useDefaultModel(ChatUtilitiesApi.defaultModelId),
    [defaultSystemMessage, setDefaultSystemMessage] = useDefaultSystemMessage(ChatUtilitiesApi.defaultSystemPrompt),
    {
      defaultModelParameters
    } = (0, DefaultModelParametersHookApi.f)(),
    [streaming2, setStreaming2] = useStreaming2(true),
    [automaticTitle2, setAutomaticTitle2] = useAutomaticTitle2(true),
    [suggestKeywords, setSuggestKeywords] = useSuggestKeywords(true),
    [searchEngine2, setSearchEngine2] = useSearchEngine2("google"),
    [userProfiles, setUserProfiles] = useUserProfiles([]),
    [customModels, setCustomModels] = useCustomModels([]),
    [latestSeenUpdate, setLatestSeenUpdate] = useLatestSeenUpdate(),
    [hiddenButtons, setHiddenButtons] = useHiddenButtons(ChatUtilitiesApi.defaultUnpinnedActions),
    [actionButtonsLabel, setActionButtonsLabel] = useActionButtonsLabel(true),
    [customSearchEngineID, setCustomSearchEngineID] = useCustomSearchEngineID(""),
    [customSearchAPIKey, setCustomSearchAPIKey] = useCustomSearchAPIKey(""),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    [pluginPresets] = usePluginPresets([]),
    [characterSettings, setCharacterSettings] = useCharacterSettings({}),
    [promptSettings, setPromptSettings] = usePromptSettings({}),
    [userInstalledModelIDs] = useUserInstalledModelIDs(ChatUtilitiesApi.suggestedModelIds),
    [ec, eu] = (0, React.useState)(false),
    [ex, em] = (0, React.useState)(""),
    [exportSelections, setExportSelections] = useExportSelections({
      chats: true,
      folders: true,
      characters: true,
      prompts: true,
      attachments: true
    }),
    [ef, eg] = (0, React.useState)(false),
    [eb, ej] = (0, React.useState)(false),
    [ev, ew] = (0, React.useState)(null),
    [ek, eO] = (0, React.useState)(false),
    [eC, eS] = (0, React.useState)(false),
    [e_, eA] = (0, React.useState)([]),
    [eE, eM] = (0, React.useState)(""),
    [eL, eI] = (0, React.useState)(""),
    {
      clearAllLocalData
    } = (0, HostedUserProviderApi.y)(),
    eT = async () => {
      let t = await userDataStoreRef.current.getAllChats({
        withArchived: true
      });
      return {
        chats: await ChatStorageSection17.T.getChatsByIDs(t.map(e => e.id)),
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
        userInstalledModelIDs
      };
    },
    eD = async () => {
      j(await eT()), m(true), g(false);
    },
    eF = b.chats.reduce((e, t) => e + (t?.messages?.length || 0), 0),
    eP = [];
  return c.length > 0 && eP.push(`<b>${eR.f._({
    id: "YVY9Iw",
    values: {
      0: c.length
    }
  })}</b>`), k?.length > 0 && eP.push(`<b>${eR.f._({
    id: "yxF19Y",
    values: {
      0: k.length
    }
  })}</b>`), customModels.length > 0 && eP.push(`<b>${eR.f._({
    id: "ao4ihU",
    values: {
      0: customModels.length
    }
  })}</b>`), v?.length > 0 && eP.push(`<b>${eR.f._({
    id: "WOnzNW",
    values: {
      0: v.length
    }
  })}</b>`), folderList.length > 0 && eP.push(`<b>${eR.f._({
    id: "Ftz_t9",
    values: {
      0: folderList.length
    }
  })}</b>`), eP.push(eR.f._({
    id: "FFdlNU",
    values: {
      0: b.chats.length,
      1: b.chats.filter(e => e.archivedAt).length,
      messagesCount: eF
    }
  })), renderSettingsDataCalculateButton({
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
    onViewArchivedChats
  });
};
