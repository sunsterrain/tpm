import { SearchInput } from "./ChatSearchViews/SearchInput.jsx";
import { useCustomModels } from "../ChatPage.jsx";
import { isChatFeatureEnabled, SIDEBAR_NAV_ITEMS } from "../ChatUtilities.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
import { useStoredUserPrompts } from "../state/SyncResponseParser.jsx";
import { useOrganizationUsageMetrics } from "../account/OrganizationUsageMetricsHook.jsx";
import { useLingui } from "@lingui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { filterAndHighlightResults } from "./filterAndHighlightResults.jsx";
export function ChatSearch({
  onEscape,
  onSelected,
  showFooter = true,
  systemCharacters,
  orgPrompts,
  allowChangeModel,
  showCharacters,
  showPromptsLibrary,
  showOutputSettings,
  hasOutputEffect,
  showModel,
  showFileUpload,
  showVoiceInput,
  hiddenInputActions,
  setHiddenInputActions,
  showKBToggle,
  showThinkingToggle,
  showBackgroundModeToggle,
  toggleActions,
  renderShortcut,
}) {
  const OrganizationUsageMetricsHookResult = useOrganizationUsageMetrics();
  const [searchText, setSearchText] = useState("");
  const [_] = useStoredUserPrompts([]);
  const [userCharacters] = useUserCharacters(null);
  const comboboxInputRef = useRef();
  const debouncedValue = useDebouncedValue(searchText, 500);
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  const { installedModels } = useInstalledModels();
  const [customModels, setCustomModels] = useCustomModels([]);
  const userDataStoreRef = chatRuntimeContext.userDataStoreRef;
  const items = useMemo(
    () =>
      allowChangeModel && showModel
        ? installedModels.map((installedModel) => ({
            formattedTitle:
              installedModel.title.toLowerCase() +
              " " +
              installedModel.title.split("-").join(" ").toLowerCase(),
            ...installedModel,
            type: "model",
          }))
        : [],
    [installedModels, allowChangeModel, showModel],
  );
  const matchingChats = useMemo(
    () =>
      searchText.length < 2
        ? []
        : items.filter((item) =>
            item.formattedTitle.includes(searchText.toLowerCase()),
          ),
    [items, searchText],
  );
  const [chatResults, setChatResults] = useState({
    filteredChats: [],
    highlighted: {},
  });
  const { i18n } = useLingui();
  const libraryResults = useMemo(() => {
    let filteredList2 = [];
    let options = {};
    if (showPromptsLibrary) {
      const { filteredList, highlighted } = filterAndHighlightResults(
        [
          ..._,
          ...(orgPrompts || []).map((orgPrompt) => ({
            ...orgPrompt,
            isFromOrg: true,
          })),
        ],
        searchText,
      );
      filteredList2 = filteredList;
      options = highlighted;
    }
    let filteredList3 = [];
    let highlighted2 = {};
    if (showCharacters) {
      const { filteredList, highlighted } = filterAndHighlightResults(
        [
          ...(isChatFeatureEnabled("defaultCharacters", chatFeatures)
            ? userCharacters || []
            : (userCharacters || []).filter(
                (userCharacter) => userCharacter.type !== "system",
              )),
          ...(systemCharacters || []).map((systemCharacter) => ({
            ...systemCharacter,
            isFromOrg: true,
          })),
        ],
        searchText,
      );
      filteredList3 = filteredList;
      highlighted2 = highlighted;
    }
    return {
      prompts: filteredList2,
      characters: filteredList3,
      highlighted: {
        ...options,
        ...highlighted2,
      },
    };
  }, [
    _,
    userCharacters,
    searchText,
    systemCharacters,
    orgPrompts,
    chatFeatures,
    showPromptsLibrary,
    showCharacters,
  ]);
  const matchingNavItems = useMemo(
    () =>
      SIDEBAR_NAV_ITEMS.filter(
        (item) =>
          !item.isToggle &&
          (item.id !== "open-prompt-library" || !!showPromptsLibrary) &&
          (item.id !== "open-ai-characters" || !!showCharacters) &&
          (item.id !== "open-output-settings" || !!showOutputSettings) &&
          (item.id !== "upload-files" || !!showFileUpload) &&
          (item.id !== "voice-input" || !!showVoiceInput) &&
          true,
      ),
    [
      showPromptsLibrary,
      showCharacters,
      showOutputSettings,
      showFileUpload,
      showVoiceInput,
    ],
  );
  const matchingToggleItems = useMemo(
    () =>
      SIDEBAR_NAV_ITEMS.filter(
        (item) =>
          !!item.isToggle &&
          (item.id !== "toggle-kb" || !!showKBToggle) &&
          (item.id !== "toggle-thinking" || !!showThinkingToggle) &&
          (item.id !== "toggle-background-mode" || !!showBackgroundModeToggle),
      ),
    [showKBToggle, showThinkingToggle, showBackgroundModeToggle],
  );
  function closeSearch({ reset } = {}) {
    setSearchText("");
    if (onEscape) {
      onEscape({
        reset,
      });
    }
  }
  useEffect(() => {
    (async () => {
      if (searchText.length >= 2) {
        setChatResults(await userDataStoreRef.current.searchChats(searchText));
      } else {
        setChatResults({
          filteredChats: [],
          highlighted: {},
        });
      }
    })();
  }, [debouncedValue]);
  useEffect(() => {
    comboboxInputRef.current?.focus();
  }, []);
  return (
    <SearchInput
      closeSearch={closeSearch}
      onSelected={onSelected}
      searchText={searchText}
      setText={setSearchText}
      callback={OrganizationUsageMetricsHookResult}
      chatFeatures={chatFeatures}
      comboboxInputRef={comboboxInputRef}
      value={chatResults}
      value2={libraryResults}
      matchingChats={matchingChats}
      matchingNavItems={matchingNavItems}
      i18n={i18n}
      hasOutputEffect={hasOutputEffect}
      renderShortcut={renderShortcut}
      hiddenInputActions={hiddenInputActions}
      setHiddenInputActions={setHiddenInputActions}
      matchingToggleItems={matchingToggleItems}
      toggleActions={toggleActions}
      showFooter={showFooter}
    />
  );
}
