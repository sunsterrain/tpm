// Conversion plan, phases 2 and 3: imports go to the module that owns a name, and every saved setting is declared once, beside its feature.
import { openProject } from "../refactor.mjs";
const project = openProject("source");
const isPage = (file) => file.startsWith("pages/");

project.flatten("modules/ChatPage.jsx");
console.log("re-exported names sent to their owner:", project.bypassAll(isPage));
project.relocate("modules/LocalState.jsx", "services/storage/persistedState.js");

const owners = {
  "features/models/modelPreferences.js": "useModelToAutoFillCharacter useCustomModels useModelsSettings useDismissedNewModelIDs useModelPresets useDefaultModel useUserInstalledModelIDs useDefaultModelParameters useStreaming useThinkingOptions useEnableBackgroundMode",
  "features/providers/providerPreferences.js": "useProviderSettings useResetOpenAIProxyAt useCurrentCompletionEndpoint",
  "features/agents/agentPreferences.js": "useDeletedCharacterIDs useCharacterSettings useCharacterListSortBy usePinnedCharacterOrder useCharacterListLayout usePinnedCharacterLayout useMemorySettings useDeletedMemoryIDs",
  "features/canvas/canvasPreferences.js": "useCanvasPrompts useFloatingToolbarPosition useEnableFloatingToolbar usePinArtifacts",
  "features/account/accountPreferences.js": "useLicenseKey useDontShowStorageLimitPopup useUserProfiles useDismissedUpgradeOfferPromotionIDs useReferralModalState useLastVerifiedToken useSentFirstMessage useDismissedOnboarding useReviewMetrics",
  "features/settings/appearancePreferences.js": "useNewBackgroundBadgeClosed useChatRightPanelWidth useContentWidth useWidenMultiResponse useFontSize useSidebarColorHue useCompactSidebarLine useSidebarWidth usedSavedSidebarOpen useSavedSidebarWidth useSidebarTheme useThemeMode useHiddenButtons useActionButtonsLabel",
  "features/settings/appPreferences.js": "useKeyboardShortcuts useExtensionURLs useInstallMobileTipDismissed useStateUpdateHistory useLatestSeenUpdate",
  "features/backup/syncPreferences.js": "useSyncSettingsEnabledMap useSyncSettingsEnabledMapOpen useLastRemindedUnsyncedChats useRemindBackupDone useLastReminded useLastDismissedSyncErrorAt useSyncInitiatedOnDevice useSyncStats useExportSelections",
  "features/chat/chatPreferences.js": "useFinalizeResponseSettings useShowEstimatedCost useShowContextLengthIndicator useCustomNumberMessagesToLoad useShowNextMessageContentTokens useDefaultSystemMessage useEnterToSend useSoundMode useVoiceAutoSend useDraftContent useAutomaticTitle useTitleGenerationSettings useSideChatSettings useContextSummarySettings useEnhancedRendering useQueueDelaySeconds useHiddenInputActions useOpenEditorClicked useExampleFilled useSuggestKeywords useEnableKB",
  "features/chat/history/chatListPreferences.js": "useFolderList useChatUniqeTags useDeletedFolderIDs useSelectedChatSortOption useFolderCategoryExpanded useSavedFolderOpenState useDeletedChatIDs useLastOpenedChatID useReopenPreviousChat useAutoArchiveOldChats useAutoDeleteArchivedChats",
  "features/prompts/promptPreferences.js": "usePromptSettings useDeletedPromptIDs usePromptLibrarySortBy usePromptListLayout",
  "features/plugins/pluginPreferences.js": "usePluginPresets useEnabledPluginsMap useSearchEngine useActivatePlugins useUserPluginSettings usePluginOAuthTokens usePluginsFilled useCustomSearchEngineID useCustomSearchAPIKey useCachedPluginPreviewSettings useDeletedPluginIDs useDraftMCPServersJSON useSavedMCPConnectorDetails useSavedMCPServersJSON useLastConnectorChecked useUserPreferredConnectorID useOAuthStateStore",
  "features/speech/speechPreferences.js": "useShowPlayButton useAutoSpeech useVoiceLanguage useWhisperPrompt useGroqWhisperModel useGroqWhisperPrompt useGroqAPIKey useAzureWhisperAPIKey useAzureWhisperEndpoint useAzureWhisperPrompt useTranscribeService useAutoStartRecord useBrowserVoice useBrowserVoiceRate useBrowserVoicePitch useElevenStability useElevenClarity useElevenVoice useElevenAPIKey useElevenModelID useElevenCustomVoices useOpenAISpeechVoice useOpenAISpeechModel useOpenAISpeechSpeed useSpeechVolume useSpeechSource",
};

// The key a browser already holds stays exactly as it is, including the two misspelt ones.
const names = { usedSavedSidebarOpen: "useSavedSidebarOpen", useChatUniqeTags: "useChatUniqueTags" };
const declaration = /^(?:\s*\/\/.*\n)*\s*const ([\w$]+) = createPersistedState\(\s*"(\w+)",?\s*\);?\s*$/;
const copies = new Map();
for (const file of [...project.present].filter((f) => !isPage(f))) {
  project.dropStatements(file, (text) => text.startsWith("createPersistedState(")); // three hooks that were created and thrown away
  for (const statement of project.read(file).body) {
    const found = statement.text.match(declaration);
    if (found) copies.set(found[2], [...(copies.get(found[2]) ?? []), [file, found[1]]]);
    else if (statement.names.length && /= createPersistedState\(/.test(statement.text)) throw Error(file + ": " + statement.text);
  }
}
const from = { src: "@/services/storage/persistedState.js", imported: "createPersistedState" };
for (const [to, keys] of Object.entries(owners))
  for (const key of keys.split(" ")) {
    const name = names[key] ?? key;
    if (!copies.has(key)) throw Error("no setting called " + key);
    project.unify(copies.get(key), to, name, `const ${name} = createPersistedState("${key}");`, [["createPersistedState", from]]);
    copies.delete(key);
  }
if (copies.size) throw Error("no owner for " + [...copies.keys()]);
console.log(await project.save());
