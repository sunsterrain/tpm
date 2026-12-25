import { messageActions } from "./chatActions.jsx";

export function createDefaultChatFeatures() {
  return {
    navBar: true,
    commandK: true,
    webSearch: true,
    promptLibrary: true,
    outputSettings: true,
    pickCharacters: true,
    uploadDocument: true,
    systemMessage: true,
    textToSpeech: true,
    communityPrompts: true,
    syncToCloud: true,
    modelSettings: true,
    systemPromptsForOnlyMembers: false,
    systemCharactersForOnlyMembers: false,
    defaultCharacters: true,
    addNewCharacters: true,
    customModels: true,
    usePlugins: true,
    addNewPlugins: true,
    addExampleChats: true,
    yourProfile: true,
    useAutoSuggestKeywords: true,
    voiceInput: true,
    importFromOpenAI: true,
    changeUILanguage: true,
    externalShare: true,
    showUsageLimitsMessage: false,
    showNewChatDescription: true,
    actionButtons: Object.fromEntries(
      messageActions.map((messageAction) => [messageAction.id, true]),
    ),
    useOpenAIWhisper: false,
    showChatInfo: true,
    showMultiResponseInfo: true,
    showCostEstimation: true,
    hideWelcomeMessageForLoggedInUsers: false,
    useOpenAITextToSpeech: true,
    useElevenLabsTextToSpeech: true,
    messageActions: Object.fromEntries(
      [
        {
          id: "edit",
          title: "Edit",
        },
        {
          id: "copy",
          title: "Copy",
        },
        {
          id: "pin",
          title: "Pin",
        },
        {
          id: "delete",
          title: "Delete",
        },
        {
          id: "show-raw",
          title: "Show Raw",
        },
        {
          id: "play",
          title: "Play",
        },
        {
          id: "fork",
          title: "Fork Chat",
        },
        {
          id: "exclude-context",
          title: "Exclude from context",
        },
      ].map((item) => [item.id, true]),
    ),
    downloadTextToSpeech: true,
    loginRequiredToViewChatInterface: false,
    showWorkspaceBar: true,
    useProjectSettings: true,
    modelParametersSettings: true,
    useAutoGenerateChatTitle: true,
    multiModels: true,
    allowTemporaryChats: true,
    allowDynamicContext: true,
    openInCodePen: true,
    showThinkingProcess: true,
    showBackgroundMode: true,
    useContextSummary: true,
    showContextSummary: true,
    showSideChatModel: true,
    useMemory: true,
  };
}

export const isChatFeatureEnabled = (text, chatFeatures) => {
  const [featureName, subFeatureName] = text.split(".");
  const chatFeature = subFeatureName
    ? (chatFeatures?.[featureName]?.[subFeatureName] ??
      defaultChatFeatures[featureName]?.[subFeatureName])
    : (chatFeatures?.[featureName] ?? defaultChatFeatures[featureName]);
  return typeof chatFeature == "object"
    ? Object.keys(chatFeature).some((chatFeatureKey) =>
        isChatFeatureEnabled(`${text}.${chatFeatureKey}`, chatFeatures),
      )
    : !!chatFeature;
};

const defaultChatFeatures = createDefaultChatFeatures();
