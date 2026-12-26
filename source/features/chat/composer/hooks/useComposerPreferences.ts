import { useUserProfiles } from "../../../account/accountPreferences.ts";
import { useFontSize } from "../../../settings/appearancePreferences.ts";
import { useKeyboardShortcuts } from "../../../settings/appPreferences.ts";
import {
  useEnterToSend,
  useSoundMode,
  useVoiceAutoSend,
  useAutomaticTitle,
  useContextSummarySettings,
  useEnhancedRendering,
  useFinalizeResponseSettings,
} from "../../chatPreferences.ts";
import {
  useSearchEngine,
  useActivatePlugins,
  useUserPluginSettings,
  useEnabledPluginsMap,
} from "../../../plugins/pluginPreferences.ts";
import { useShowPlayButton, useAutoSpeech } from "../../../speech/speechPreferences.ts";
import { useCallback, useMemo, useRef, useState } from "react";
import { keyboardShortcuts } from "../../../settings/settingsDefaults.ts";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
} from "../../../../shared/constants/ApplicationConstants.ts";
import { useSession } from "../../../../services/sync/Session.ts";
import { useChatRuntimeContext } from "../../ChatRuntimeContext.jsx";

/** The chat preferences, host settings and small view switches the composer reads. */
export function useComposerPreferences({ defaultEditingIndex }: { defaultEditingIndex: any }) {
  const [userProfiles] = useUserProfiles([]);
  const currentUserProfile = useMemo(
    () => (userProfiles || []).find((userProfile: any) => userProfile.isCurrent),
    [userProfiles],
  );
  const [enterToSend, setEnterToSend] = useEnterToSend(true);
  const [soundMode] = useSoundMode(true);
  const [voiceAutoSend] = useVoiceAutoSend(false);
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
  const [fontSize] = useFontSize("small");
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
    hasSeenPromotion,
    isLicenseRequired,
    fontSize,
    hasUsageLimits,
    inert,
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
    setHasSeenPromotion,
    setIsLicenseRequired,
    setInert,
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
