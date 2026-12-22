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
  const [text, setText] = useState("");
  const [_] = useStoredUserPrompts([]);
  const [userCharacters] = useUserCharacters(null);
  const ref = useRef();
  const debouncedValue = useDebouncedValue(text, 500);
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
  const value2 = useMemo(
    () =>
      text.length < 2
        ? []
        : items.filter((item) =>
            item.formattedTitle.includes(text.toLowerCase()),
          ),
    [items, text],
  );
  const [record, setRecord] = useState({
    filteredChats: [],
    highlighted: {},
  });
  const { i18n } = useLingui();
  const value3 = useMemo(() => {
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
        text,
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
        text,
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
    text,
    systemCharacters,
    orgPrompts,
    chatFeatures,
    showPromptsLibrary,
    showCharacters,
  ]);
  const value4 = useMemo(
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
  const value5 = useMemo(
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
  function helper({ reset } = {}) {
    setText("");
    if (onEscape) {
      onEscape({
        reset,
      });
    }
  }
  useEffect(() => {
    (async () => {
      if (text.length >= 2) {
        setRecord(await userDataStoreRef.current.searchChats(text));
      } else {
        setRecord({
          filteredChats: [],
          highlighted: {},
        });
      }
    })();
  }, [debouncedValue]);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <SearchInput
      G10={helper}
      onSelected={onSelected}
      N10={text}
      setText={setText}
      callback={OrganizationUsageMetricsHookResult}
      chatFeatures={chatFeatures}
      comboboxInputRef={ref}
      value={record}
      value2={value3}
      R10={value2}
      W10={value4}
      i18n={i18n}
      hasOutputEffect={hasOutputEffect}
      renderShortcut={renderShortcut}
      hiddenInputActions={hiddenInputActions}
      setHiddenInputActions={setHiddenInputActions}
      H10={value5}
      toggleActions={toggleActions}
      showFooter={showFooter}
    />
  );
}
