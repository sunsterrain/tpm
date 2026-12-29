import type { AgentSummary } from "./agent";
import type { Attachment, DateValue } from "./attachment";
import type { Message } from "./message";
import type { ModelParameters, ModelSummary } from "./model";
import type { TokenUsage } from "./usage";

/** A reply that is being written right now. */
export interface ResponseGenerator {
  id: string;
  metadata: {
    type: "GEN_MAIN_CHAT" | "GEN_MULTI_RESPONSE" | "GEN_CANVAS_RESPONSE" | (string & {});
    responseID?: string;
    messageUUID?: string;
    [key: string]: any;
  };
}

/** A saved copy of a chat that can be restored. */
export interface ChatSnapshot {
  id: string;
  createdAt: DateValue;
  messagesCount?: number;
  size?: number;
  [key: string]: any;
}

/** A question asked beside the chat, in its own small window. */
export interface SideChat {
  id: string;
  question?: string;
  position?: { x: number; y: number };
  historyMessages?: Message[];
  modelID?: string;
  [key: string]: any;
}

/** One group of steps, or one message, in the list under a reply. */
export interface ActivityGroup {
  kind: "activity-group" | "message" | (string & {});
  active?: boolean;
  startedAt?: DateValue | null;
  finishedAt?: DateValue | null;
  renderOnly?: boolean;
  parts: any[];
  message?: Message;
  index?: number;
  [key: string]: any;
}

/** One page a web search found. */
export interface WebSearchSource {
  id?: string;
  url: string;
  title?: string;
  faviconDomain?: string;
  snippet?: string;
  snippets?: string[];
  [key: string]: any;
}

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
  activeResponseGenerators: ResponseGenerator[];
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
  tags?: { id: string; name: string }[];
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
