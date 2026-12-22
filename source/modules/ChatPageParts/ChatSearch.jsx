import { SearchInput } from "./ChatSearchViews/SearchInput.jsx";
import { useCustomModels } from "../ChatPage.jsx";
import { isChatFeatureEnabled, SIDEBAR_NAV_ITEMS } from "../ChatUtilities.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useDebouncedValue } from "../ui/InteractionHooks.jsx";
import { UserCharactersHook } from "../agents/UserCharactersHook.jsx";
import { SyncResponseParser } from "../state/SyncResponseParser.jsx";
import { OrganizationUsageMetricsHook } from "../account/OrganizationUsageMetricsHook.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import { filterAndHighlightResults } from "./filterAndHighlightResults.jsx";
import "react/jsx-runtime";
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
  let OrganizationUsageMetricsHookResult = OrganizationUsageMetricsHook(),
    [text, setText] = React.useState(""),
    [_] = SyncResponseParser([]),
    [value] = UserCharactersHook(null),
    ref = React.useRef(),
    debouncedValue = useDebouncedValue(text, 500),
    chatRuntimeContext = useChatRuntimeContext(),
    { chatFeatures } = chatRuntimeContext.serverHostConfig,
    { installedModels } = InstalledModelsHook(),
    [customModels, setCustomModels] = useCustomModels([]),
    userDataStoreRef = chatRuntimeContext.userDataStoreRef,
    items = React.useMemo(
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
    ),
    value2 = React.useMemo(
      () =>
        text.length < 2
          ? []
          : items.filter((item) =>
              item.formattedTitle.includes(text.toLowerCase()),
            ),
      [items, text],
    ),
    [record, setRecord] = React.useState({
      filteredChats: [],
      highlighted: {},
    }),
    { i18n } = useLingui(),
    value3 = React.useMemo(() => {
      let items2 = [],
        options = {};
      if (showPromptsLibrary) {
        let { filteredList, highlighted } = filterAndHighlightResults(
          [
            ..._,
            ...(orgPrompts || []).map((item) => ({
              ...item,
              isFromOrg: true,
            })),
          ],
          text,
        );
        items2 = filteredList;
        options = highlighted;
      }
      let items3 = [],
        options2 = {};
      if (showCharacters) {
        let { filteredList, highlighted } = filterAndHighlightResults(
          [
            ...(isChatFeatureEnabled("defaultCharacters", chatFeatures)
              ? value || []
              : (value || []).filter((item) => item.type !== "system")),
            ...(systemCharacters || []).map((item) => ({
              ...item,
              isFromOrg: true,
            })),
          ],
          text,
        );
        items3 = filteredList;
        options2 = highlighted;
      }
      return {
        prompts: items2,
        characters: items3,
        highlighted: {
          ...options,
          ...options2,
        },
      };
    }, [
      _,
      value,
      text,
      systemCharacters,
      orgPrompts,
      chatFeatures,
      showPromptsLibrary,
      showCharacters,
    ]),
    value4 = React.useMemo(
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
    ),
    value5 = React.useMemo(
      () =>
        SIDEBAR_NAV_ITEMS.filter(
          (item) =>
            !!item.isToggle &&
            (item.id !== "toggle-kb" || !!showKBToggle) &&
            (item.id !== "toggle-thinking" || !!showThinkingToggle) &&
            (item.id !== "toggle-background-mode" ||
              !!showBackgroundModeToggle),
        ),
      [showKBToggle, showThinkingToggle, showBackgroundModeToggle],
    );
  function helper({ reset } = {}) {
    setText("");
    onEscape &&
      onEscape({
        reset,
      });
  }
  React.useEffect(() => {
    (async () => {
      text.length >= 2
        ? setRecord(await userDataStoreRef.current.searchChats(text))
        : setRecord({
            filteredChats: [],
            highlighted: {},
          });
    })();
  }, [debouncedValue]);
  React.useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <SearchInput
      G={helper}
      onSelected={onSelected}
      N={text}
      C={setText}
      k={OrganizationUsageMetricsHookResult}
      chatFeatures={chatFeatures}
      S={ref}
      z={record}
      q={value3}
      R={value2}
      W={value4}
      i18n={i18n}
      hasOutputEffect={hasOutputEffect}
      renderShortcut={renderShortcut}
      hiddenInputActions={hiddenInputActions}
      setHiddenInputActions={setHiddenInputActions}
      H={value5}
      toggleActions={toggleActions}
      showFooter={showFooter}
    />
  );
}
