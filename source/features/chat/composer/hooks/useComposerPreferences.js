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
import { useShowPlayButton, useAutoSpeech } from "../../../speech/speechPreferences.js";
import { useCallback, useMemo, useRef, useState } from "react";
import { keyboardShortcuts } from "../../../settings/settingsDefaults.js";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
} from "../../../../shared/constants/ApplicationConstants.js";
import { useSession } from "../../../../services/sync/Session.js";
import { useChatRuntimeContext } from "../../ChatRuntimeContext.jsx";

/** The chat preferences, host settings and small view switches the composer reads. */
export function useComposerPreferences({ defaultEditingIndex }) {
  const [userProfiles] = useUserProfiles([]);
  const currentUserProfile = useMemo(
    () => (userProfiles || []).find((userProfile) => userProfile.isCurrent),
    [userProfiles],
  );
  const [enterToSend, setEnterToSend] = useEnterToSend(true);
  const [soundMode] = useSoundMode(true);
  const [voiceAutoSend] = useVoiceAutoSend(false);
  const [isModelSettingsDialogOpen, setIsModelSettingsDialogOpen] = useState(false);
  const [automaticTitle] = useAutomaticTitle(true);
  const [contextSummarySettings] = useContextSummarySettings({
    enabled: true,
    prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
  });
  const [enhancedRendering] = useEnhancedRendering(true);
  const [finalizeResponseSettings] = useFinalizeResponseSettings({
    prompt: FINALIZE_RESPONSES_PROMPT,
  });
  const [editingIndex, setEditingIndex] = useState(defaultEditingIndex);
  const [searchEngine] = useSearchEngine("google");
  const { syncStats } = useSession();
  const [customShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  const [skippedMessagesCount, setSkippedMessagesCount] = useState(0);
  const [showPlayButton] = useShowPlayButton(false);
  const [autoSpeech] = useAutoSpeech(false);
  const [isCharacterListOpen, setIsCharacterListOpen] = useState(false);
  const [enabledPluginsMap] = useEnabledPluginsMap({});
  const [activatePlugins, setActivatePlugins] = useActivatePlugins(true);
  const [userPluginSettings] = useUserPluginSettings({});
  const chatRuntimeContext = useChatRuntimeContext();
  const {
    firstAssistantMessage,
    assistantTitle,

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
  const [isLicenseRequired, setIsLicenseRequired] = useState(false);
  const [lastMessageMinHeight, setLastMessageMinHeight] = useState(0);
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
    lastMessageMinHeight,
    editingIndex,
    enabledPluginsMap,
    enhancedRendering,
    enterToSend,
    exampleChats,
    fileUploadMaxTokens,
    firstAssistantMessage,
    isCharacterListOpen,
    hasSeenPromotion,
    isPromptLibraryOpen,
    isLicenseRequired,
    fontSize,
    hasUsageLimits,
    inert,
    isModelSettingsDialogOpen,
    isPinnedMessagesOpen,
    customShortcuts,
    managed,
    isAnonymousUser,
    metadata,
    webSearchSources,
    isSendWaitingRef,
    searchEngine,
    setActivatePlugins,
    setLastMessageMinHeight,
    setEditingIndex,
    setEnterToSend,
    setIsCharacterListOpen,
    setHasSeenPromotion,
    setIsPromptLibraryOpen,
    setIsLicenseRequired,
    setInert,
    setIsModelSettingsDialogOpen,
    setIsPinnedMessagesOpen,
    setWebSearchSources,
    setSkippedMessagesCount,
    showKnowledgeBaseResults,
    showPlayButton,
    skippedMessagesCount,
    soundMode,
    syncStats,
    finalizeResponsePrompt,
    userPluginSettings,
    currentUserProfile,
    voiceAutoSend,
  };
}
