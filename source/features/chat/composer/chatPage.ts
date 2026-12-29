import type { Agent, Chat, Folder, Prompt } from "../../../shared/types";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import type { ChatFeatures } from "../chatFeatures.ts";
import type { ChatController } from "../generation/ChatController.ts";

/** Which chat is open and how it starts. */
export interface OpenedChat {
  chatID: string;
  chatController: ChatController;
  preloadChatData: Chat | null;
  preloadUserData: any;
  searchTarget: { messageIndex: number; matchedResponseID: string | undefined } | null;
  defaultEditingIndex: number;
  initialChatSystemMessage: string;
}

/** The part of it `SharedChatMessages` reads from storage. */
export type LoadedChat = Pick<OpenedChat, "preloadChatData" | "preloadUserData" | "searchTarget">;

/** What the person may do here, and what happens when they may not. */
export interface ChatAccess {
  authenticated: any;
  onUnauthorized: (() => void) | null;
  onRequestCloudLogin: () => void;
  useClientSideModel: boolean;
  showBuyButton: boolean | undefined;
  setOpenBuy: Dispatch<SetStateAction<boolean>>;
  setCloudStorageExceedPopupData: (value: any) => void;
}

/** Starting, switching, copying and removing chats. */
export interface ChatListActions {
  onChatSelected: (chat: any, historyState: { search: string }) => void;
  onCreateNewChatInFolder: (folder: Folder) => void;
  onDeleteChat: (chatIDs: string[]) => void;
  onEditChatTitle: (targetChatID: string, chatTitle: string) => void;
  onExportChat: (chatID: string) => void;
  onForkChat: () => void;
  onMessagesCountChanged: (count: any) => void;
  onNewChatPersisted: (chat: Chat) => void;
  onNewChatRequested: (value?: {
    clonedChat?: Chat;
    defaultEditting?: boolean;
    character?: Agent;
  }) => void;
  onRestoreToNewChat: (snapshot: string) => void;
  onTemporaryChatStarted: (id: string) => void;
}

/** Other parts of the workspace the chat can open. */
export interface WorkspaceLinks {
  onGlobalModelSettingsClick: () => void;
  onNotification: Dispatch<SetStateAction<boolean>>;
  onOpenManageSharedLinks?: (shareType: string) => void;
  onOpenPluginsSettings: (plugin?: any) => void;
  onOpenProjectSettings: (folderID?: string) => void;
  onOpenShareChatPopup: (chatID: string) => void;
  onSpeechSettingClick: () => void;
  onUserProfileClick?: () => void;
  setIsKbWelcomeDialogOpen: Dispatch<SetStateAction<boolean>>;
  setOpenCharacterList: (open: boolean) => void;
}

/** Models, agents and prompts the organization has set for everyone. */
export interface OrganizationChatSettings {
  allowChangeModel: boolean;
  allowCustomModel: boolean;
  allowResetCharacter: boolean;
  allowToShowCostEstimation: boolean;
  chatFeatures: ChatFeatures;
  defaultSelectedCharacter: any;
  orgDefaultModel: any;
  orgForcedCharacter: Agent | undefined;
  orgModelSettings: any;
  orgPrompts: Prompt[];
  requireSelectCharacterBeforeChat: any;
  systemCharacters: Agent[];
  systemModels: any;
}

/** Texts, branding and the sidebar next to the chat. */
export interface ChatPageDisplay {
  customBrandSection: ((align?: "top") => ReactNode) | null;
  footerMessage: any;
  onCloseDesktopSidebar: () => void;
  onSidebarMenuClick: (event: any) => void;
  overrideBotAvatarURL: string;
  setShowFirstMsgTooltip: Dispatch<SetStateAction<boolean>>;
  showFirstMsgTooltip: boolean;
  showWelcomeMessage: boolean;
  sidebarOpen: boolean;
  sidebarWidth: number;
  welcomeMessage: any;
}

/** Everything the chat needs to know about the workspace around it. */
export interface ChatPage
  extends OpenedChat,
    ChatAccess,
    ChatListActions,
    WorkspaceLinks,
    OrganizationChatSettings,
    ChatPageDisplay {}
