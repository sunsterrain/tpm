import type { Chat } from "../../../shared/types";
import { highlightChatMatches } from "./highlightChatMatches.tsx";
import { ChatSearchDialogContent } from "./ChatSearchDialogContent.tsx";
import { useCustomModels } from "../../models/modelPreferences.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { COMPOSER_ACTIONS } from "../chatActions.tsx";
import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.ts";
import { useUserCharacters } from "../../agents/useUserCharacters.ts";
import { useStoredUserPrompts } from "../../../services/sync/SyncResponseParser.ts";
import { useOrganizationUsageMetrics } from "../../account/useOrganizationUsageMetrics.ts";
import { useLingui } from "@lingui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { filterAndHighlightResults } from "./filterAndHighlightResults.tsx";
import type { Agent, Prompt } from "../../../shared/types";

interface ChatSearchProps {
  onEscape: (value: { reset?: boolean | undefined }) => void;
  onSelected: (event: Record<string, any>, searchText: string) => void;
  showFooter?: boolean;
  systemCharacters: Agent[];
  orgPrompts: Prompt[];
  allowChangeModel: boolean;
  showCharacters: boolean;
  showPromptsLibrary: boolean;
  showOutputSettings: boolean;
  hasOutputEffect: boolean;
  showModel: boolean;
  showFileUpload: boolean;
  showVoiceInput: boolean;
  hiddenInputActions: string[];
  setHiddenInputActions: (value: (previousHiddenInputActions: any[]) => any[]) => void;
  showKBToggle: boolean;
  showThinkingToggle: boolean;
  showBackgroundModeToggle: boolean | undefined;
  toggleActions: {
    "toggle-kb": { enabled: boolean; setEnabled: (enabled: boolean) => void };
    "toggle-thinking": { enabled: boolean; setEnabled: (enabled: boolean) => void };
    "toggle-background-mode": { enabled: boolean; setEnabled: (enabled: boolean) => void };
  };
  renderShortcut: (shortcutID: string) => any;
  systemModels?: any;
  modelEnabledMap?: any;
}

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
}: ChatSearchProps) {
  const usageMetrics = useOrganizationUsageMetrics();
  const [searchText, setSearchText] = useState("");
  const [userPrompts] = useStoredUserPrompts([]);
  const [userCharacters] = useUserCharacters(null);
  const comboboxInputRef = useRef<any>();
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
  const [chatResults, setChatResults] = useState<{
    filteredChats: Chat[];
    highlighted: Record<string, any>;
    searchRegex?: any;
  }>({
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
          ...userPrompts!,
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
  function closeSearch({ reset }: { reset?: boolean } = {}) {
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
          highlightChatMatches((await userDataStoreRef.current.searchChats(searchText)) as any),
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
