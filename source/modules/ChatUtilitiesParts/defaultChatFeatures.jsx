import { messageActions } from "../ChatUtilities.jsx";
export function createDefaultChatFeatures() {
  return {
    navBar: !0,
    commandK: !0,
    webSearch: !0,
    promptLibrary: !0,
    outputSettings: !0,
    pickCharacters: !0,
    uploadDocument: !0,
    systemMessage: !0,
    textToSpeech: !0,
    communityPrompts: !0,
    syncToCloud: !0,
    modelSettings: !0,
    systemPromptsForOnlyMembers: !1,
    systemCharactersForOnlyMembers: !1,
    defaultCharacters: !0,
    addNewCharacters: !0,
    customModels: !0,
    usePlugins: !0,
    addNewPlugins: !0,
    addExampleChats: !0,
    yourProfile: !0,
    useAutoSuggestKeywords: !0,
    voiceInput: !0,
    importFromOpenAI: !0,
    changeUILanguage: !0,
    externalShare: !0,
    showUsageLimitsMessage: !1,
    showNewChatDescription: !0,
    actionButtons: Object.fromEntries(messageActions.map(e => [e.id, !0])),
    useOpenAIWhisper: !1,
    showChatInfo: !0,
    showMultiResponseInfo: !0,
    showCostEstimation: !0,
    hideWelcomeMessageForLoggedInUsers: !1,
    useOpenAITextToSpeech: !0,
    useElevenLabsTextToSpeech: !0,
    messageActions: Object.fromEntries([{
      id: "edit",
      title: "Edit"
    }, {
      id: "copy",
      title: "Copy"
    }, {
      id: "pin",
      title: "Pin"
    }, {
      id: "delete",
      title: "Delete"
    }, {
      id: "show-raw",
      title: "Show Raw"
    }, {
      id: "play",
      title: "Play"
    }, {
      id: "fork",
      title: "Fork Chat"
    }, {
      id: "exclude-context",
      title: "Exclude from context"
    }].map(e => [e.id, !0])),
    downloadTextToSpeech: !0,
    loginRequiredToViewChatInterface: !1,
    showWorkspaceBar: !0,
    useProjectSettings: !0,
    modelParametersSettings: !0,
    useAutoGenerateChatTitle: !0,
    multiModels: !0,
    allowTemporaryChats: !0,
    allowDynamicContext: !0,
    openInCodePen: !0,
    showThinkingProcess: !0,
    showBackgroundMode: !0,
    useContextSummary: !0,
    showContextSummary: !0,
    showSideChatModel: !0,
    useMemory: !0
  };
}
