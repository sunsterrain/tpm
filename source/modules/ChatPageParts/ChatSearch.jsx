import { renderSearchInput } from "./ChatSearchViews/SearchInput.jsx";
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
  let k = OrganizationUsageMetricsHook(),
    [N, C] = React.useState(""),
    [_] = SyncResponseParser([]),
    [O] = UserCharactersHook(null),
    S = React.useRef(),
    L = useDebouncedValue(N, 500),
    M = useChatRuntimeContext(),
    { chatFeatures } = M.serverHostConfig,
    { installedModels } = InstalledModelsHook(),
    [customModels, setCustomModels] = useCustomModels([]),
    userDataStoreRef = M.userDataStoreRef,
    U = React.useMemo(
      () =>
        allowChangeModel && showModel
          ? installedModels.map((e) => ({
              formattedTitle:
                e.title.toLowerCase() +
                " " +
                e.title.split("-").join(" ").toLowerCase(),
              ...e,
              type: "model",
            }))
          : [],
      [installedModels, allowChangeModel, showModel],
    ),
    R = React.useMemo(
      () =>
        N.length < 2
          ? []
          : U.filter((e) => e.formattedTitle.includes(N.toLowerCase())),
      [U, N],
    ),
    [z, F] = React.useState({
      filteredChats: [],
      highlighted: {},
    }),
    { i18n } = useLingui(),
    q = React.useMemo(() => {
      let e = [],
        t = {};
      if (showPromptsLibrary) {
        let { filteredList, highlighted } = filterAndHighlightResults(
          [
            ..._,
            ...(orgPrompts || []).map((e) => ({
              ...e,
              isFromOrg: true,
            })),
          ],
          N,
        );
        e = filteredList;
        t = highlighted;
      }
      let s = [],
        i = {};
      if (showCharacters) {
        let { filteredList, highlighted } = filterAndHighlightResults(
          [
            ...(isChatFeatureEnabled("defaultCharacters", chatFeatures)
              ? O || []
              : (O || []).filter((e) => "system" !== e.type)),
            ...(systemCharacters || []).map((e) => ({
              ...e,
              isFromOrg: true,
            })),
          ],
          N,
        );
        s = filteredList;
        i = highlighted;
      }
      return {
        prompts: e,
        characters: s,
        highlighted: {
          ...t,
          ...i,
        },
      };
    }, [
      _,
      O,
      N,
      systemCharacters,
      orgPrompts,
      chatFeatures,
      showPromptsLibrary,
      showCharacters,
    ]),
    W = React.useMemo(
      () =>
        SIDEBAR_NAV_ITEMS.filter(
          (e) =>
            !e.isToggle &&
            ("open-prompt-library" !== e.id || !!showPromptsLibrary) &&
            ("open-ai-characters" !== e.id || !!showCharacters) &&
            ("open-output-settings" !== e.id || !!showOutputSettings) &&
            ("upload-files" !== e.id || !!showFileUpload) &&
            ("voice-input" !== e.id || !!showVoiceInput) &&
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
    H = React.useMemo(
      () =>
        SIDEBAR_NAV_ITEMS.filter(
          (e) =>
            !!e.isToggle &&
            ("toggle-kb" !== e.id || !!showKBToggle) &&
            ("toggle-thinking" !== e.id || !!showThinkingToggle) &&
            ("toggle-background-mode" !== e.id || !!showBackgroundModeToggle),
        ),
      [showKBToggle, showThinkingToggle, showBackgroundModeToggle],
    );
  function G({ reset } = {}) {
    C("");
    onEscape &&
      onEscape({
        reset,
      });
  }
  React.useEffect(() => {
    (async () => {
      N.length >= 2
        ? F(await userDataStoreRef.current.searchChats(N))
        : F({
            filteredChats: [],
            highlighted: {},
          });
    })();
  }, [L]);
  React.useEffect(() => {
    S.current?.focus();
  }, []);
  return renderSearchInput({
    G,
    onSelected,
    N,
    C,
    k,
    chatFeatures,
    S,
    z,
    q,
    R,
    W,
    i18n,
    hasOutputEffect,
    renderShortcut,
    hiddenInputActions,
    setHiddenInputActions,
    H,
    toggleActions,
    showFooter,
  });
}
