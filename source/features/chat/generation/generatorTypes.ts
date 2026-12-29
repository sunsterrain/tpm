import type { Agent, Attachment, Message, Model, Plugin, Provider } from "../../../shared/types";
import type { getOrCreateCachedValue } from "../../../services/api/ClientCache.ts";
import type { loadSkillResourceFromLocalBlob } from "./ModelResponse.ts";
import type { runPlugin } from "./runPlugin.ts";

type MaybePromise<T> = T | Promise<T>;

/** Reads a file the user attached, as a data URL or as a File. */
export interface BlobStorageController {
  getBlobBase64: (localBlobID: string, options?: Record<string, any>) => Promise<any>;
  getBlobAsFile?: (localBlobID: string, name?: string) => Promise<any>;
}

/** Remembers uploaded files and other slow results between requests. */
export type CacheController = typeof getOrCreateCachedValue;

/** Whose memories an answer may read and write. */
export interface MemoryScope {
  entityType: string;
  entityID: string;
}

export interface ContextSummarySettings {
  enabled: boolean;
  prompt?: string;
}

/** What a chat hands to the class that writes its answers. */
export interface ModelResponseGeneratorOptions {
  id: string;
  metadata?: Record<string, any>;
  getPluginByUUID?: (pluginUUID: string) => MaybePromise<Plugin | undefined>;
  getPluginByFunctionName?: (functionName: string) => MaybePromise<Plugin | undefined>;
  getModelByID: (modelID: string) => MaybePromise<any>;
  getProviderWithSettingsByID: (providerID: string) => MaybePromise<Provider | undefined | void>;
  getAgentByID?: (agentID: string) => MaybePromise<Agent | undefined | void>;
  getAgentByName?: (agentName: string) => MaybePromise<Agent | undefined>;
  getPluginSettingValuesByUUID?: (pluginUUID: string) => MaybePromise<Record<string, any>>;
  getPluginUserCredentialsByUUID?: (pluginUUID: string) => MaybePromise<any>;
  getPluginOAuthConfig?: (pluginUUID: string) => MaybePromise<any>;
  getModelOverrideParamsByID?: (modelID: string) => MaybePromise<Record<string, any>>;
  getPrefillMessages?: () => MaybePromise<Message[] | undefined>;
  getSystemPrompt?: () => MaybePromise<string | undefined>;
  getKnowledgeBaseIndex?: (options: { tags?: string[] }) => Promise<string>;
  getKnowledgeBaseQueryResult?: (options: { query?: string; tags?: string[] }) => Promise<any>;
  getKnowledgeBaseChunksContent?: (options: {
    documentID?: string;
    chunkIndex?: number;
    chunkCount?: number;
  }) => Promise<any>;
  getMemoriesByEntity?: (options: any) => MaybePromise<any>;
  getPostMessageReminder?: () => MaybePromise<string | undefined>;
  substituteConcealedTexts?: (texts: string[]) => MaybePromise<string[]>;
  getConcealPluginOutputID?: (content: unknown) => MaybePromise<string>;
  getPriorityModelParams?: (options: any) => MaybePromise<Record<string, any>>;
  getDefaultSystemModel?: () => MaybePromise<string>;
  getMCPClientWithLock?: (
    mcpConnectionID: string,
    task: (client: any) => Promise<any>,
  ) => Promise<any>;
  checkPluginUsageLimit?: (pluginUUID: string) => MaybePromise<boolean>;
  checkTokenUsageLimit?: (options: any) => MaybePromise<any>;
  getContextSummarySettings?: () => Promise<ContextSummarySettings>;
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
  loadSkillResource?: typeof loadSkillResourceFromLocalBlob;
  pluginRunner?: { runPlugin: typeof runPlugin };
  onEventSent?: (eventName: string, payload: unknown) => void;
  onRequestPrepared?: (request: any) => void;
  customLLMDependencies?: Record<string, any>;
  pluginExecutionTimeout?: number;
  createPresignedBlobURLs?: (options: {
    syncedAttachments: any[];
    blobSource?: any;
    blobIDs?: string[];
  }) => Promise<any>;
  saveChatAttachments?: (...args: any[]) => any;
  backgroundRequestTimeout?: number;
  getChatAttachmentRegistry?: () => MaybePromise<Record<string, Attachment> | undefined>;
  streamTextDeltas?: boolean;
}
