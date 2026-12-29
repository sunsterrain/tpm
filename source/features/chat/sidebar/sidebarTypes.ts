import type { Chat, Folder } from "../../../shared/types";
import type { useChatSearch } from "./useChatSearch.ts";
import type { useChatSelection } from "./useChatSelection.ts";
import type { useSidebarChatActions } from "./useSidebarChatActions.ts";

/** What the sidebar can ask the workspace to do with chats. */
export interface WorkspaceChatActions {
  searchChats: any;
  moveChatsToFolder: (value: any[], value2: any) => void;
  onArchiveChat: (chatID: string) => void;
  onArchiveMultipleChats: (chatIDs: string[]) => void;
  onUnarchiveChat: (chatID: string) => void;
  onUnarchiveMultipleChats: (chatIDs: string[]) => void;
  onDeleteChats: (chatIDs: string[]) => void;
  onEditChatTitle: any;
  onNewChatRequested: () => void;
  onCreateNewChatInFolder: (folder: Folder) => void;
  onChatSelected: (chat: Chat) => void;
  onToggleFavorite: (chat: any) => void;
  onUpdateChatTags: (chatID: string, tags: any[]) => void;
  onDuplicateChat: (chatID: string) => void;
  onProfileClick: () => void;
  onExportChats: (chatIDs: string[]) => void;
  onProjectSettingsClick: (folder: any) => void;
  onOpenShareChatPopup: (chatID: string) => void;
  getAgentByID: any;
}

/** Who is signed in, which licence they have, and the dialogs the bottom of the sidebar opens. */
export interface SidebarAccount {
  setOpenDecrypt: (value: boolean) => void;
  setOpenAPIKeysPopup: (value: boolean) => void;
  setOpenCloudLoginPopup: (value: boolean) => void;
  licenseVerified: boolean | null | undefined;
  setOpenBuy: (value: boolean) => void;
  licensePlan: any;
  cloudTokenPayload: any;
  onReviewUnsyncedChats: () => void;
  setOpenSecurityPopup: (value: boolean) => void;
}

export type ChatSearch = ReturnType<typeof useChatSearch>;
export type ChatSelection = ReturnType<typeof useChatSelection>;
export type SidebarChatActions = ReturnType<typeof useSidebarChatActions>;
