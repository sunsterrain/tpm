import type { AgentSummary } from "./agent";
import type { Attachment, DateValue } from "./attachment";
import type { Message } from "./message";
import type { ModelParameters, ModelSummary } from "./model";
import type { TokenUsage } from "./usage";

/** What was removed locally, so cloud sync doesn't bring it back. Each list keeps the most recent entries only. */
export interface ChatSyncMetadata {
  deletedMessageUUIDs?: string[];
  deletedResponseIDs?: string[];
  deletedAttachmentIDs?: string[];
  deletedSyncedBlobIDs?: string[];
}

/** Lets a reload pick up a reply that is still being written. */
export interface SavedControllerState {
  chatID: string;
  isLoading: boolean;
  activeResponseGenerators: any[];
  mainChatGeneratorID: string | null;
}

/** Fields shared by a full chat and its entry in the sidebar. */
interface ChatBase {
  /** Model id. */
  model?: string;
  modelInfo?: ModelSummary;
  /** The models of a chat that talks to several at once. */
  selectedMultimodelIDs?: string[];
  /** The chat's agent. */
  character?: AgentSummary | null;
  chatTitle?: string;
  preview?: string;
  tags?: string[];
  folderID?: string | null;
  createdAt?: DateValue;
  updatedAt?: DateValue;
  lastMessageCreatedAt?: DateValue;
  syncedAt?: DateValue | null;
  favoritedAt?: DateValue | null;
  archivedAt?: DateValue | null;
  deletedAt?: DateValue | null;
}

/** A conversation as saved in browser storage. */
export interface Chat extends ChatBase {
  id: string;
  /** Older chats were saved with this instead of `id`. */
  chatID?: string;
  messages?: Message[];
  chatParams?: Partial<ModelParameters>;
  /** Files used in the chat, by id. Messages refer to them. */
  attachmentRegistry?: Record<string, Attachment>;
  linkedPlugins?: string[];
  tokenUsage?: TokenUsage;
  savedControllerState?: SavedControllerState | null;
  syncMetadata?: ChatSyncMetadata;
  title?: string;
  newID?: string;
  userProfilePicURL?: string;
}

/** The light version used for lists, built by features/chat/history/chatListHelpers.ts. */
export interface ChatListItem extends ChatBase {
  id: string;
  chatID: string;
  title?: string;
}
