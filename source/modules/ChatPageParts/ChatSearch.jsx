import { renderSearchInput } from "./ChatSearchViews/SearchInput.jsx";
import { OrganizationUsageMetricsHookApi, SyncResponseParserSection1, UserCharactersHookApi, InteractionHooksApi, ChatRuntimeContextApi, InstalledModelsHookApi, useCustomModels, Translation, ChatUtilitiesApi, HeadlessuiReact2, Locale, ClockSearchAndUtilityIconsSection1, DescriptionActiveView, PinOutlineIconApi, PinFilledIconApi, HeadlessuiReact6, HeadlessuiReact7, InfoCircleIconApi, HeadlessuiReact8 } from "../ChatPage.jsx";
import * as React from "react";
import { ChatPageView18 } from "./ChatPageView18.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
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
  renderShortcut
}) {
  let k = (0, OrganizationUsageMetricsHookApi.f)(),
    [N, C] = (0, React.useState)(""),
    [_] = (0, SyncResponseParserSection1.f)([]),
    [O] = (0, UserCharactersHookApi.f)(null),
    S = (0, React.useRef)(),
    L = (0, InteractionHooksApi.k)(N, 500),
    M = (0, ChatRuntimeContextApi.s)(),
    {
      chatFeatures
    } = M.serverHostConfig,
    {
      installedModels
    } = (0, InstalledModelsHookApi.f)(),
    [customModels, setCustomModels] = useCustomModels([]),
    userDataStoreRef = M.userDataStoreRef,
    U = (0, React.useMemo)(() => allowChangeModel && showModel ? installedModels.map(e => ({
      formattedTitle: e.title.toLowerCase() + " " + e.title.split("-").join(" ").toLowerCase(),
      ...e,
      type: "model"
    })) : [], [installedModels, allowChangeModel, showModel]),
    R = (0, React.useMemo)(() => N.length < 2 ? [] : U.filter(e => e.formattedTitle.includes(N.toLowerCase())), [U, N]),
    [z, F] = (0, React.useState)({
      filteredChats: [],
      highlighted: {}
    }),
    {
      i18n
    } = (0, Translation.z)(),
    q = (0, React.useMemo)(() => {
      let e = [],
        t = {};
      if (showPromptsLibrary) {
        let {
          filteredList,
          highlighted
        } = ChatPageView18([..._, ...(orgPrompts || []).map(e => ({
          ...e,
          isFromOrg: true
        }))], N);
        e = filteredList, t = highlighted;
      }
      let s = [],
        i = {};
      if (showCharacters) {
        let {
          filteredList,
          highlighted
        } = ChatPageView18([...((0, ChatUtilitiesApi.isChatFeatureEnabled)("defaultCharacters", chatFeatures) ? O || [] : (O || []).filter(e => "system" !== e.type)), ...(systemCharacters || []).map(e => ({
          ...e,
          isFromOrg: true
        }))], N);
        s = filteredList, i = highlighted;
      }
      return {
        prompts: e,
        characters: s,
        highlighted: {
          ...t,
          ...i
        }
      };
    }, [_, O, N, systemCharacters, orgPrompts, chatFeatures, showPromptsLibrary, showCharacters]),
    W = (0, React.useMemo)(() => ChatUtilitiesApi.aq.filter(e => !e.isToggle && ("open-prompt-library" !== e.id || !!showPromptsLibrary) && ("open-ai-characters" !== e.id || !!showCharacters) && ("open-output-settings" !== e.id || !!showOutputSettings) && ("upload-files" !== e.id || !!showFileUpload) && ("voice-input" !== e.id || !!showVoiceInput) && true), [showPromptsLibrary, showCharacters, showOutputSettings, showFileUpload, showVoiceInput]),
    H = (0, React.useMemo)(() => ChatUtilitiesApi.aq.filter(e => !!e.isToggle && ("toggle-kb" !== e.id || !!showKBToggle) && ("toggle-thinking" !== e.id || !!showThinkingToggle) && ("toggle-background-mode" !== e.id || !!showBackgroundModeToggle)), [showKBToggle, showThinkingToggle, showBackgroundModeToggle]);
  function G({
    reset
  } = {}) {
    C(""), onEscape && onEscape({
      reset
    });
  }
  return (0, React.useEffect)(() => {
    (async () => {
      N.length >= 2 ? F(await userDataStoreRef.current.searchChats(N)) : F({
        filteredChats: [],
        highlighted: {}
      });
    })();
  }, [L]), (0, React.useEffect)(() => {
    S.current?.focus();
  }, []), renderSearchInput({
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
    showFooter
  });
}
