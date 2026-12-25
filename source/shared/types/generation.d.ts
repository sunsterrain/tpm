import type { ContentPart } from "./attachment";
import type { Message } from "./message";

/** What `run` in features/chat/generation/tools/run.js needs to get a reply. */
export interface GenerationRequest {
  /** Model id. */
  model: string;
  agentID?: string;
  pluginUUIDs?: string[];
  historyMessages: Message[];
  /** Messages the user sent while the reply was being written. */
  queuedMessages?: Message[];
  queueDelaySeconds?: number;
  generationParams?: Record<string, unknown>;
  contextVariables?: Record<string, unknown>;
  thinkingOptions?: Record<string, unknown>;
  project?: Record<string, unknown>;
  userProfile?: Record<string, unknown>;
  enableKnowledgeBase?: boolean;
  knowledgeBaseOnlyForAgents?: boolean;
  memorySettings?: Record<string, unknown> | null;
  runInBackground?: boolean;
  timezoneOffset?: number;
  pluginDeadlineAt?: number;
  enableEnhancedRendering?: boolean;
}

/** Events a reply sends while it is written. There is no single response object: listeners build the message from these. */
export type GenerationEvent =
  | "started"
  | "streamTextChunk"
  | "messagesAdded"
  | "messagesUpdated"
  | "attachmentRegistryUpdated"
  | "loadingStateUpdated"
  | "queuedMessagesChanged"
  | "tokenUsed"
  | "tokenUsageUpdated"
  | "titleUpdated"
  | "memoryUpdated"
  | "contextSkipped"
  | "dynamicContextEndpointsUpdated"
  | "backgroundModeStateChanged"
  | "backgroundPolled"
  | "continuationRequired"
  | "maxTokensReached"
  | "clientFetchFailed"
  | "pluginOAuthTokenRefreshed"
  | "playAudioRequested"
  | "toolAborted"
  | "streamError"
  | "error"
  | "aborted"
  | "finished"
  | "closed"
  | "destroyed";

/** Result of choosing which part of a long chat to summarise. */
export interface SummarySelection {
  messages: Message[];
  endingMessageUUID: string | null;
  summarizedMessagesCount: number;
}

export type MessageContent = string | ContentPart[] | null | undefined;
