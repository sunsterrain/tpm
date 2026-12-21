import {
  useUserProfiles,
  useEnterToSend,
  useSoundMode,
  useVoiceAutoSend,
  useAutomaticTitle,
  useContextSummarySettings,
  useEnhancedRendering,
  useFinalizeResponseSettings2,
  useSearchEngine,
  useKeyboardShortcuts6,
  useShowPlayButton,
  useAutoSpeech,
  useEnabledPluginsMap2,
  useActivatePlugins,
  useUserPluginSettings,
  useFontSize2,
  getAttachmentFiles,
  useOpenEditorClicked,
  useSyncSettingsEnabledMap,
  useShowEstimatedCost2,
  usePinArtifacts,
} from "../../ChatPage.jsx";
import * as React from "react";
import {
  getOutputCustomInstructions,
  keyboardShortcuts,
  isChatFeatureEnabled,
} from "../../ChatUtilities.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
} from "../../state/ApplicationConstants.jsx";
import { useSession } from "../../Session.jsx";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { handleContentAttachments } from "../../chat/AttachmentReferenceResolver.jsx";
export function useChatComposerCharactersByMessageLimits({
  attachmentRegistry,
  defaultEdittingIndex,
  draftContentEntry,
  messages,
  preloadChatData,
}) {
  let [userProfiles] = useUserProfiles([]);
  let value10 = React.useMemo(
    () => (userProfiles || []).find((item) => item.isCurrent),
    [userProfiles],
  );
  let [enterToSend, setEnterToSend] = useEnterToSend(true);
  let [soundMode] = useSoundMode(true);
  let [isOpen, setIsOpen] = React.useState(
    preloadChatData?.chatParams?.showOutputSettings || "",
  );
  let [outputTone, setOutputTone] = React.useState(
    preloadChatData?.chatParams?.outputTone || "",
  );
  let [outputLanguage, setOutputLanguage] = React.useState(
    preloadChatData?.chatParams?.outputLanguage || "",
  );
  let [outputStyle, setOutputStyle] = React.useState(
    preloadChatData?.chatParams?.outputStyle || "",
  );
  let [outputFormat, setOutputFormat] = React.useState(
    preloadChatData?.chatParams?.outputFormat || "",
  );
  let [outputCustomInstructions, setOutputCustomInstructions] = React.useState(
    getOutputCustomInstructions(preloadChatData?.chatParams),
  );
  let isMissing2 = !!(
    outputTone ||
    outputLanguage ||
    outputStyle ||
    outputFormat ||
    outputCustomInstructions
  );
  let [voiceAutoSend] = useVoiceAutoSend(false);
  let [isOpen2, setIsOpen2] = React.useState(false);
  let [automaticTitle] = useAutomaticTitle(true);
  let [contextSummarySettings] = useContextSummarySettings({
    enabled: true,
    prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
  });
  let [enhancedRendering] = useEnhancedRendering(true);
  let [finalizeResponseSettings2] = useFinalizeResponseSettings2({
    prompt: FINALIZE_RESPONSES_PROMPT,
  });
  let [edittingIndex, setEdittingIndex] = React.useState(defaultEdittingIndex);
  let [searchEngine] = useSearchEngine("google");
  let { syncStats } = useSession();
  let [keyboardShortcuts6] = useKeyboardShortcuts6(keyboardShortcuts);
  let [skippedMessagesCount, setSkippedMessagesCount] = React.useState(0);
  let [showPlayButton] = useShowPlayButton(false);
  let [autoSpeech] = useAutoSpeech(false);
  let [flag3, setFlag3] = React.useState(false);
  let [flag4, setFlag4] = React.useState(false);
  let [enabledPluginsMap2] = useEnabledPluginsMap2({});
  let [activatePlugins, setActivatePlugins] = useActivatePlugins(true);
  let [userPluginSettings] = useUserPluginSettings({});
  let chatRuntimeContext = useChatRuntimeContext();
  let {
    firstAssistantMessage,
    assistantTitle,
    isAPIKeyOptional,
    exampleChats,
    charactersByMessageLimits = [],
    hasUsageLimits,
    metadata,
    managed,
    allowUserAPIKey,
    showKnowledgeBaseResults,
    currentUser,
  } = chatRuntimeContext.serverHostConfig || {};
  let matches3 = currentUser?.externalUserID === "anonymous";
  let fileUploadMaxTokens = metadata?.fileUploadMaxTokens;
  let trimmed =
    metadata?.finalizeResponsePrompt?.trim() ||
    finalizeResponseSettings2?.prompt?.trim() ||
    FINALIZE_RESPONSES_PROMPT;
  let [flag5, setFlag5] = React.useState(false);
  let [flag6, setFlag6] = React.useState(false);
  let [fontSize2] = useFontSize2("small");
  let [isOpen3, setIsOpen3] = React.useState(false);
  let [record, setRecord] = React.useState({
    open: false,
    sources: [],
  });
  let [state3, setState3] = React.useState(
    (defaultEdittingIndex > -1 &&
      Array.isArray(messages[defaultEdittingIndex]?.content) &&
      handleContentAttachments({
        content: messages[defaultEdittingIndex].content,
        attachments: attachmentRegistry,
      }).filter((item) => "text" !== item.type)) ||
      getAttachmentFiles(draftContentEntry) ||
      [],
  );
  let [flag7, setFlag7] = React.useState(false);
  let [count, setCount] = React.useState(0);
  let [state4, setState4] = React.useState(new Set());
  let [state5, setState5] = React.useState(new Map());
  let value11 = React.useMemo(() => {
    let number = 0,
      number2 = 0;
    for (let item of state3) {
      let value6 = state5.get(item.id);
      if (value6) {
        number += value6.progress * value6.total;
        number2 += value6.total;
      }
    }
    return number2 ? Math.floor((number / number2) * 100) : 0;
  }, [state3, state5]);
  let [inert, setInert] = React.useState(false);
  let ref2 = React.useRef(false);
  let callback5 = React.useCallback(() => {
    ref2.current = false;
    setInert(false);
  }, []);
  return {
    activatePlugins,
    allowUserAPIKey,
    assistantTitle,
    autoSpeech,
    automaticTitle,
    callback5,
    charactersByMessageLimits,
    chatRuntimeContext,
    contextSummarySettings,
    count,
    edittingIndex,
    enabledPluginsMap2,
    enhancedRendering,
    enterToSend,
    exampleChats,
    fileUploadMaxTokens,
    firstAssistantMessage,
    flag3,
    flag4,
    flag5,
    flag6,
    flag7,
    fontSize2,
    hasUsageLimits,
    inert,
    isMissing2,
    isOpen,
    isOpen2,
    isOpen3,
    keyboardShortcuts6,
    managed,
    matches3,
    metadata,
    outputCustomInstructions,
    outputFormat,
    outputLanguage,
    outputStyle,
    outputTone,
    record,
    ref2,
    searchEngine,
    setActivatePlugins,
    setCount,
    setEdittingIndex,
    setEnterToSend,
    setFlag3,
    setFlag4,
    setFlag5,
    setFlag6,
    setFlag7,
    setInert,
    setIsOpen,
    setIsOpen2,
    setIsOpen3,
    setOutputCustomInstructions,
    setOutputFormat,
    setOutputLanguage,
    setOutputStyle,
    setOutputTone,
    setRecord,
    setSkippedMessagesCount,
    setState3,
    setState4,
    setState5,
    showKnowledgeBaseResults,
    showPlayButton,
    skippedMessagesCount,
    soundMode,
    state3,
    state4,
    state5,
    syncStats,
    trimmed,
    userPluginSettings,
    value10,
    value11,
    voiceAutoSend,
  };
}
