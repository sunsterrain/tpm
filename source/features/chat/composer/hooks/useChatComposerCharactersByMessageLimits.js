import { getAttachmentFiles } from "../../generation/mergeIntoMessageField.js";
import { useUserProfiles } from "../../../account/accountPreferences.js";
import { useFontSize } from "../../../settings/appearancePreferences.js";
import { useKeyboardShortcuts } from "../../../settings/appPreferences.js";
import {
  useEnterToSend,
  useSoundMode,
  useVoiceAutoSend,
  useAutomaticTitle,
  useContextSummarySettings,
  useEnhancedRendering,
  useFinalizeResponseSettings,
} from "../../chatPreferences.js";
import {
  useSearchEngine,
  useActivatePlugins,
  useUserPluginSettings,
  useEnabledPluginsMap,
} from "../../../plugins/pluginPreferences.js";
import {
  useShowPlayButton,
  useAutoSpeech,
} from "../../../speech/speechPreferences.js";
import { useCallback, useMemo, useRef, useState } from "react";
import { getOutputCustomInstructions } from "../../generation/prompts.js";
import { keyboardShortcuts } from "../../../settings/settingsDefaults.js";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
} from "../../../../shared/constants/ApplicationConstants.js";
import { useSession } from "../../../../services/sync/Session.js";
import { useChatRuntimeContext } from "../../ChatRuntimeContext.jsx";
import { handleContentAttachments } from "../../../attachments/AttachmentReferenceResolver.js";

export function useChatComposerCharactersByMessageLimits({
  attachmentRegistry,
  defaultEdittingIndex,
  draftContentEntry,
  messages,
  preloadChatData,
}) {
  const [userProfiles] = useUserProfiles([]);
  const currentUserProfile = useMemo(
    () => (userProfiles || []).find((userProfile) => userProfile.isCurrent),
    [userProfiles],
  );
  const [enterToSend, setEnterToSend] = useEnterToSend(true);
  const [soundMode] = useSoundMode(true);
  const [isOpen, setIsOpen] = useState(
    preloadChatData?.chatParams?.showOutputSettings || "",
  );
  const [outputTone, setOutputTone] = useState(
    preloadChatData?.chatParams?.outputTone || "",
  );
  const [outputLanguage, setOutputLanguage] = useState(
    preloadChatData?.chatParams?.outputLanguage || "",
  );
  const [outputStyle, setOutputStyle] = useState(
    preloadChatData?.chatParams?.outputStyle || "",
  );
  const [outputFormat, setOutputFormat] = useState(
    preloadChatData?.chatParams?.outputFormat || "",
  );
  const [outputCustomInstructions, setOutputCustomInstructions] = useState(
    getOutputCustomInstructions(preloadChatData?.chatParams),
  );
  const hasOutputSettings = !!(
    outputTone ||
    outputLanguage ||
    outputStyle ||
    outputFormat ||
    outputCustomInstructions
  );
  const [voiceAutoSend] = useVoiceAutoSend(false);
  const [isModelSettingsDialogOpen, setIsModelSettingsDialogOpen] =
    useState(false);
  const [automaticTitle] = useAutomaticTitle(true);
  const [contextSummarySettings] = useContextSummarySettings({
    enabled: true,
    prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
  });
  const [enhancedRendering] = useEnhancedRendering(true);
  const [finalizeResponseSettings] = useFinalizeResponseSettings({
    prompt: FINALIZE_RESPONSES_PROMPT,
  });
  const [edittingIndex, setEdittingIndex] = useState(defaultEdittingIndex);
  const [searchEngine] = useSearchEngine("google");
  const { syncStats } = useSession();
  const [customShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  const [skippedMessagesCount, setSkippedMessagesCount] = useState(0);
  const [showPlayButton] = useShowPlayButton(false);
  const [autoSpeech] = useAutoSpeech(false);
  const [isOutputSettingsOpen, setIsOutputSettingsOpen] = useState(false);
  const [isCharacterListOpen, setIsCharacterListOpen] = useState(false);
  const [enabledPluginsMap] = useEnabledPluginsMap({});
  const [activatePlugins, setActivatePlugins] = useActivatePlugins(true);
  const [userPluginSettings] = useUserPluginSettings({});
  const chatRuntimeContext = useChatRuntimeContext();
  const {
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
  const isAnonymousUser = currentUser?.externalUserID === "anonymous";
  const fileUploadMaxTokens = metadata?.fileUploadMaxTokens;
  const finalizeResponsePrompt =
    metadata?.finalizeResponsePrompt?.trim() ||
    finalizeResponseSettings?.prompt?.trim() ||
    FINALIZE_RESPONSES_PROMPT;
  const [hasSeenPromotion, setHasSeenPromotion] = useState(false);
  const [isPromptLibraryOpen, setIsPromptLibraryOpen] = useState(false);
  const [fontSize] = useFontSize("small");
  const [isPinnedMessagesOpen, setIsPinnedMessagesOpen] = useState(false);
  const [webSearchSources, setWebSearchSources] = useState({
    open: false,
    sources: [],
  });
  const [draftAttachments, setDraftAttachments] = useState(
    (defaultEdittingIndex > -1 &&
      Array.isArray(messages[defaultEdittingIndex]?.content) &&
      handleContentAttachments({
        content: messages[defaultEdittingIndex].content,
        attachments: attachmentRegistry,
      }).filter((item) => item.type !== "text")) ||
      getAttachmentFiles(draftContentEntry) ||
      [],
  );
  const [isLicenseRequired, setIsLicenseRequired] = useState(false);
  const [lastMessageMinHeight, setLastMessageMinHeight] = useState(0);
  const [pendingUploads, setPendingUploads] = useState(new Set());
  const [uploadProgressByFile, setUploadProgressByFile] = useState(new Map());
  const attachmentTotals = useMemo(() => {
    let loadedBytes = 0;
    let totalBytes = 0;
    for (const draftAttachment of draftAttachments) {
      const progress = uploadProgressByFile.get(draftAttachment.id);
      if (progress) {
        loadedBytes += progress.progress * progress.total;
        totalBytes += progress.total;
      }
    }
    return totalBytes ? Math.floor((loadedBytes / totalBytes) * 100) : 0;
  }, [draftAttachments, uploadProgressByFile]);
  const [inert, setInert] = useState(false);
  const isSendWaitingRef = useRef(false);
  const cancelWaitingSend = useCallback(() => {
    isSendWaitingRef.current = false;
    setInert(false);
  }, []);
  return {
    activatePlugins,
    allowUserAPIKey,
    assistantTitle,
    autoSpeech,
    automaticTitle,
    cancelWaitingSend,
    charactersByMessageLimits,
    chatRuntimeContext,
    contextSummarySettings,
    count: lastMessageMinHeight,
    edittingIndex,
    enabledPluginsMap,
    enhancedRendering,
    enterToSend,
    exampleChats,
    fileUploadMaxTokens,
    firstAssistantMessage,
    isOutputSettingsOpen,
    isCharacterListOpen,
    hasSeenPromotion,
    isPromptLibraryOpen,
    isLicenseRequired,
    fontSize2: fontSize,
    hasUsageLimits,
    inert,
    hasOutputSettings,
    isOpen,
    isModelSettingsDialogOpen,
    isPinnedMessagesOpen,
    customShortcuts,
    managed,
    isAnonymousUser,
    metadata,
    outputCustomInstructions,
    outputFormat,
    outputLanguage,
    outputStyle,
    outputTone,
    record: webSearchSources,
    isSendWaitingRef,
    searchEngine,
    setActivatePlugins,
    setCount: setLastMessageMinHeight,
    setEdittingIndex,
    setEnterToSend,
    setIsOutputSettingsOpen,
    setIsCharacterListOpen,
    setHasSeenPromotion,
    setIsPromptLibraryOpen,
    setIsLicenseRequired,
    setInert,
    setIsOpen,
    setIsModelSettingsDialogOpen,
    setIsPinnedMessagesOpen,
    setOutputCustomInstructions,
    setOutputFormat,
    setOutputLanguage,
    setOutputStyle,
    setOutputTone,
    setRecord: setWebSearchSources,
    setSkippedMessagesCount,
    setDraftAttachments,
    setPendingUploads,
    setUploadProgressByFile,
    showKnowledgeBaseResults,
    showPlayButton,
    skippedMessagesCount,
    soundMode,
    draftAttachments,
    pendingUploads,
    uploadProgressByFile,
    syncStats,
    trimmed: finalizeResponsePrompt,
    userPluginSettings,
    currentUserProfile,
    attachmentTotals,
    voiceAutoSend,
  };
}
