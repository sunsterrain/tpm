import { highlightChatMatches } from "./highlightChatMatches.jsx";
import { ChatSearchDialogContent } from "./ChatSearchDialogContent.jsx";
import { useCustomModels } from "../../models/modelPreferences.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { COMPOSER_ACTIONS } from "../chatActions.jsx";
import { useInstalledModels } from "../../models/useInstalledModels.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.js";
import { useUserCharacters } from "../../agents/useUserCharacters.js";
import { useStoredUserPrompts } from "../../../services/sync/SyncResponseParser.js";
import { useOrganizationUsageMetrics } from "../../account/useOrganizationUsageMetrics.js";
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
  const usageMetrics = useOrganizationUsageMetrics();
  const [searchText, setSearchText] = useState("");
  const [userPrompts] = useStoredUserPrompts([]);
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
        : items.filter((item) => item.formattedTitle.includes(searchText.toLowerCase())),
    [items, searchText],
  );
  const [chatResults, setChatResults] = useState({
    filteredChats: [],
    highlighted: {},
  });
  const { i18n } = useLingui();
  const libraryResults = useMemo(() => {
    let prompts = [];
    let searchResults = {};
    if (showPromptsLibrary) {
      const { filteredList, highlighted } = filterAndHighlightResults(
        [
          ...userPrompts,
          ...(orgPrompts || []).map((orgPrompt) => ({
            ...orgPrompt,
            isFromOrg: true,
          })),
        ],
        searchText,
      );
      prompts = filteredList;
      searchResults = highlighted;
    }
    let characters = [];
    let characterHighlights = {};
    if (showCharacters) {
      const { filteredList, highlighted } = filterAndHighlightResults(
        [
          ...(isChatFeatureEnabled("defaultCharacters", chatFeatures)
            ? userCharacters || []
            : (userCharacters || []).filter((userCharacter) => userCharacter.type !== "system")),
          ...(systemCharacters || []).map((systemCharacter) => ({
            ...systemCharacter,
            isFromOrg: true,
          })),
        ],
        searchText,
      );
      characters = filteredList;
      characterHighlights = highlighted;
    }
    return {
      prompts,
      characters,
      highlighted: {
        ...searchResults,
        ...characterHighlights,
      },
    };
  }, [
    userPrompts,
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
      COMPOSER_ACTIONS.filter(
        (item) =>
          !item.isToggle &&
          (item.id !== "open-prompt-library" || !!showPromptsLibrary) &&
          (item.id !== "open-ai-characters" || !!showCharacters) &&
          (item.id !== "open-output-settings" || !!showOutputSettings) &&
          (item.id !== "upload-files" || !!showFileUpload) &&
          (item.id !== "voice-input" || !!showVoiceInput) &&
          true,
      ),
    [showPromptsLibrary, showCharacters, showOutputSettings, showFileUpload, showVoiceInput],
  );
  const matchingToggleItems = useMemo(
    () =>
      COMPOSER_ACTIONS.filter(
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
        setChatResults(
          highlightChatMatches(await userDataStoreRef.current.searchChats(searchText)),
        );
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
    <ChatSearchDialogContent
      closeSearch={closeSearch}
      onSelected={onSelected}
      searchText={searchText}
      setSearchText={setSearchText}
      recordPromptUse={usageMetrics}
      chatFeatures={chatFeatures}
      comboboxInputRef={comboboxInputRef}
      chatResults={chatResults}
      libraryResults={libraryResults}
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
