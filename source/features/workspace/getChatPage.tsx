import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import type {
  ChatAccess,
  ChatListActions,
  ChatPage,
  ChatPageDisplay,
  OpenedChat,
  OrganizationChatSettings,
  WorkspaceLinks,
} from "../chat/composer/chatPage.ts";
import { CustomBrandSectionContainer } from "../organization/CustomBrandSectionContainer.tsx";
import type { SidebarControls } from "../marketing/NavigationSidebarLayout.tsx";
import { getOrCreateChatController } from "./actions/getOrCreateChatController.ts";
import type { LoadedChat } from "../chat/composer/chatPage.ts";
import type { ChatWorkspaceView } from "./hooks/useChatWorkspaceView.ts";

function hasOrganizationPlan({ serverHostConfig }: ChatWorkspaceView) {
  return serverHostConfig?.orgActive || serverHostConfig?.freeMessagesRemaining > 0;
}

function getOpenedChat(workspace: ChatWorkspaceView, loadedChat: LoadedChat): OpenedChat {
  const { chatID, defaultEditingIndex, initialChatSystemMessage } = workspace;
  return {
    ...loadedChat,
    chatID,
    chatController: getOrCreateChatController(workspace, {
      chatID,
      preloadChatData: loadedChat.preloadChatData,
    }),
    defaultEditingIndex,
    initialChatSystemMessage,
  };
}

function getChatAccess(workspace: ChatWorkspaceView): ChatAccess {
  const { hostConfig, serverHostConfig, workspaceActions, workspaceSession } = workspace;
  return {
    authenticated:
      hasOrganizationPlan(workspace) &&
      (serverHostConfig?.licenseToken ||
        (workspace.lastVerifiedToken && workspace.licenseVerified)),
    onUnauthorized:
      hostConfig?.managed && !hostConfig?.allowGuests ? workspaceActions.openAdminAuthDialog : null,
    onRequestCloudLogin: () => workspace.setOpenCloudLoginPopup(true),
    useClientSideModel: !workspace.requiresManagedProvider,
    showBuyButton: workspaceSession.isLicenseRequired,
    setOpenBuy: workspace.setOpenBuy,
    setCloudStorageExceedPopupData: workspace.setCloudStorageExceededData,
  };
}

function getChatListActions(workspace: ChatWorkspaceView): ChatListActions {
  const { workspaceActions, workspaceSession, chatItemActions } = workspace;
  const { chatActions } = workspaceSession;
  return {
    onChatSelected: (chat, historyState) => {
      workspaceSession.openChat(chat, historyState);
    },
    onCreateNewChatInFolder: chatActions.startChatInFolder,
    onDeleteChat: chatActions.handleDeleteChatsByIDs,
    onEditChatTitle: chatItemActions.renameChat,
    onExportChat: (chatID) => workspaceActions.handleExportChats([chatID]),
    onForkChat: chatActions.handleForkChatAtMessage,
    onMessagesCountChanged: workspaceActions.handleElapsedTime,
    onNewChatPersisted: chatActions.addExistingChat,
    onNewChatRequested: chatActions.handleNewChatRequested,
    onRestoreToNewChat: chatActions.handleRestoreChatSnapshot,
    onTemporaryChatStarted: chatActions.handleAddChats,
  };
}

function getWorkspaceLinks(workspace: ChatWorkspaceView): WorkspaceLinks {
  const { hostConfig, workspaceActions, workspaceSession } = workspace;
  const { updateCurrentTab } = workspaceSession.chatActions;
  return {
    onGlobalModelSettingsClick: () => updateCurrentTab("models"),
    onNotification: workspace.setShowNotification,
    onOpenManageSharedLinks:
      workspace.licensePayload && workspace.cloudTokenPayload
        ? workspaceActions.handleOpenManageSharedLinks
        : undefined,
    onOpenPluginsSettings: workspaceActions.openPlugins,
    onOpenProjectSettings: workspace.setCurrentOpenProjectSettingsPopup,
    onOpenShareChatPopup: workspaceActions.updateChatID,
    onSpeechSettingClick: workspaceActions.handleSpeechSettingClick,
    onUserProfileClick: isChatFeatureEnabled("yourProfile", hostConfig.chatFeatures)
      ? workspace.chatItemActions.openProfileSettings
      : undefined,
    setIsKbWelcomeDialogOpen: workspace.setIsKbWelcomeDialogOpen,
    setOpenCharacterList: () => updateCurrentTab("agents"),
  };
}

function getOrganizationChatSettings({
  characterFromLink,
  hostConfig,
  serverHostConfig,
  workspaceActions,
}: ChatWorkspaceView): OrganizationChatSettings {
  const { orgForcedCharacter } = workspaceActions;
  return {
    allowChangeModel: !serverHostConfig?.useDefaultModelSettings,
    allowCustomModel: isChatFeatureEnabled("customModels", hostConfig.chatFeatures),
    allowResetCharacter: !orgForcedCharacter,
    allowToShowCostEstimation:
      isChatFeatureEnabled("showCostEstimation", hostConfig.chatFeatures) ||
      hostConfig.externalAuthConfig?.type === "setapp",
    chatFeatures: hostConfig?.chatFeatures,
    defaultSelectedCharacter: characterFromLink || orgForcedCharacter,
    orgDefaultModel: serverHostConfig?.defaultModel,
    orgForcedCharacter,
    orgModelSettings: serverHostConfig?.modelSettings,
    orgPrompts: serverHostConfig?.systemPrompts,
    requireSelectCharacterBeforeChat: hostConfig.requireSelectCharacterBeforeChat,
    systemCharacters: serverHostConfig?.systemCharacters,
    systemModels: serverHostConfig?.systemModels,
  };
}

/** Organizations can hide the welcome message from people who have signed in. */
function shouldShowWelcomeMessage(workspace: ChatWorkspaceView) {
  const { hostConfig, lastVerifiedToken, serverHostConfig, user } = workspace;
  if (!isChatFeatureEnabled("hideWelcomeMessageForLoggedInUsers", hostConfig?.chatFeatures)) {
    return true;
  }
  const isLoggedIn = serverHostConfig?.requireLicenseKey
    ? !!lastVerifiedToken
    : hasOrganizationPlan(workspace) &&
      serverHostConfig?.licenseToken &&
      user?.externalUserID !== "anonymous";
  return !isLoggedIn;
}

function getChatPageDisplay(
  workspace: ChatWorkspaceView,
  { sidebarOpen, sidebarWidth, setSidebarOpen, closeDesktopSidebar }: SidebarControls,
): ChatPageDisplay {
  const { hostConfig } = workspace;
  return {
    customBrandSection: hostConfig.hosted
      ? (align) => <CustomBrandSectionContainer hostConfig={hostConfig} align={align} />
      : null,
    footerMessage: hostConfig.footerMessage,
    onCloseDesktopSidebar: closeDesktopSidebar,
    onSidebarMenuClick: (event) => {
      event.preventDefault();
      event.stopPropagation();
      setSidebarOpen((previousSidebarOpen) => !previousSidebarOpen);
    },
    overrideBotAvatarURL: hostConfig ? hostConfig.botAvatarURL : undefined,
    setShowFirstMsgTooltip: workspace.setShowFirstMsgTooltip,
    showFirstMsgTooltip: workspace.showFirstMsgTooltip,
    showWelcomeMessage: shouldShowWelcomeMessage(workspace),
    sidebarOpen,
    sidebarWidth,
    welcomeMessage: hostConfig?.welcomeMessage,
  };
}

/** Puts together what the open chat needs from the workspace around it. */
export function getChatPage(
  workspace: ChatWorkspaceView,
  loadedChat: LoadedChat,
  sidebar: SidebarControls,
): ChatPage {
  return {
    ...getOpenedChat(workspace, loadedChat),
    ...getChatAccess(workspace),
    ...getChatListActions(workspace),
    ...getWorkspaceLinks(workspace),
    ...getOrganizationChatSettings(workspace),
    ...getChatPageDisplay(workspace, sidebar),
  };
}
