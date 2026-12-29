import type { Attachment } from "../../../shared/types";
import type { ModelResponseGeneratorOptions } from "./generatorTypes.ts";
import type { CacheController } from "./generatorTypes.ts";
import type { BlobStorageController } from "./generatorTypes.ts";
import type { ContentPart, Message, Plugin, PluginFunction } from "../../../shared/types";
import { DynamicContextManager } from "./DynamicContextManager.ts";
import {
  PluginAuthRequiredError,
  PluginMCPConnectionError,
  INTERNAL_MESSAGES_ADDED,
} from "./ModelResponse.ts";
import { resolveVariableDefaults } from "../../plugins/Toolbox.ts";
import { resolveMessageAttachments } from "../../attachments/AttachmentReferenceResolver.ts";
import { BLOCK_SOURCE } from "../../../services/storage/chatStorageHelpers.ts";
import { getPluginFunctions } from "../../../services/storage/ChatStorage.ts";
import { McpConnectorClient } from "../../plugins/McpConnectorClient.ts";
import { loadMemoriesForScopes, MEMORY_PLUGIN_UUID } from "../../agents/MemoryCommandRuntime.ts";
import { appendTextToMessage } from "../conversation/messageText.ts";
import { getOutputCustomInstructions } from "./prompts.ts";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  SKILL_RESOURCE_TYPE,
} from "../../../shared/constants/ApplicationConstants.ts";
import { ATTACHMENTS_PLUGIN } from "../../attachments/attachmentsPlugin.ts";
import EventEmitter from "eventemitter3";
import { createModelResponseStreamEmitter } from "./createModelResponseStreamEmitter.ts";
import { buildSkillResourceContent } from "./buildSkillResourceContent.ts";
import { getPluginOAuthAccessToken } from "./getPluginOAuthAccessToken.ts";
import { run } from "./tools/run.ts";
import { checkAndExecuteTools } from "./tools/checkAndExecuteTools.ts";
import { knowledgeBaseHandler } from "./tools/knowledgeBaseHandler.ts";
import { knowledgeBaseChunksContentHandler } from "./tools/knowledgeBaseChunksContentHandler.ts";
import { attachmentCmdHandler } from "./tools/attachmentCmdHandler.ts";
import { toolboxHandler } from "./tools/toolboxHandler.ts";
import { memoryCmdHandler } from "./tools/memoryCmdHandler.ts";
import { loadSkillHandler } from "./tools/loadSkillHandler.ts";
import { readSkillResourceHandler } from "./tools/readSkillResourceHandler.ts";
import { saveOutputAttachments } from "./tools/saveOutputAttachments.ts";
import { pluginHandler } from "./tools/pluginHandler.ts";
import { resolveAttachmentParamsForPlugin } from "./tools/resolveAttachmentParamsForPlugin.ts";
import { processAuthorizedResourcesBeforeExposing } from "./tools/processAuthorizedResourcesBeforeExposing.ts";
import { createPresignedURLsForAttachments } from "./tools/createPresignedURLsForAttachments.ts";
import { createPresignedURLsForMessageAttachments } from "./tools/createPresignedURLsForMessageAttachments.ts";
import { createPresignedURLsForAgentTrainingFiles } from "./tools/createPresignedURLsForAgentTrainingFiles.ts";
import { extractFunctionsFromPlugin } from "./tools/extractFunctionsFromPlugin.ts";
import { pollBackgroundMessageResult } from "./tools/pollBackgroundMessageResult.ts";
import { processMessageResult } from "./tools/processMessageResult.ts";
import { processToolContentBlocks } from "./tools/processToolContentBlocks.ts";
import { checkAndSummarizeContextIfNeeded } from "./tools/checkAndSummarizeContextIfNeeded.ts";
import { LOAD_SKILL_FUNCTION } from "../../agents/skills.ts";
import { v4 as uuidv4 } from "uuid";
import { parseAndReplaceJSON } from "../../plugins/PluginVariableInterpolation.ts";

interface LocalInput {
  skillUUID: string;
  skill: string;
  path: any;
}

export class ModelResponseGenerator extends EventEmitter {
  declare _advertisedSkillsByName: Map<string, any>;
  declare _memoryChatID: string | null | undefined;
  declare _memoryProjectID: string | null | undefined;
  declare _memoryAgentID: string | null | undefined;
  declare _memoryAllowedScopes: any[];
  declare _memoryRuntimePlugin: any;
  declare _memoryScopes: any[];
  declare _memoryStore: any;
  declare _savedAttachments: Record<string, Attachment>;
  declare abortController: AbortController;
  declare activatedSkillNames: Set<string>;
  declare backgroundRequest: any;
  declare backgroundRequestTimeout: NonNullable<
    ModelResponseGeneratorOptions["backgroundRequestTimeout"]
  >;
  declare blobStorageController: ModelResponseGeneratorOptions["blobStorageController"];
  declare cacheController: ModelResponseGeneratorOptions["cacheController"];
  declare canQueueDuringGeneration: boolean;
  declare checkPluginUsageLimit: ModelResponseGeneratorOptions["checkPluginUsageLimit"];
  declare checkTokenUsageLimit: ModelResponseGeneratorOptions["checkTokenUsageLimit"];
  declare closed: boolean;
  declare createPresignedBlobURLs: ModelResponseGeneratorOptions["createPresignedBlobURLs"];
  declare customLLMDependencies: ModelResponseGeneratorOptions["customLLMDependencies"];
  declare dynamicContextManager: DynamicContextManager;
  declare emitStreamEvent: ReturnType<typeof createModelResponseStreamEmitter> | null;
  declare getAgentByID: ModelResponseGeneratorOptions["getAgentByID"];
  declare getAgentByName: ModelResponseGeneratorOptions["getAgentByName"];
  declare getAttachmentsByIDs: (attachmentIDs: string[]) => Promise<Attachment[]>;
  declare getChatAttachmentRegistry: ModelResponseGeneratorOptions["getChatAttachmentRegistry"];
  declare getConcealPluginOutputID: ModelResponseGeneratorOptions["getConcealPluginOutputID"];
  declare getContextSummarySettings: NonNullable<
    ModelResponseGeneratorOptions["getContextSummarySettings"]
  >;
  declare getDefaultSystemModel: ModelResponseGeneratorOptions["getDefaultSystemModel"];
  declare getKnowledgeBaseChunksContent: ModelResponseGeneratorOptions["getKnowledgeBaseChunksContent"];
  declare getKnowledgeBaseIndex: ModelResponseGeneratorOptions["getKnowledgeBaseIndex"];
  declare getKnowledgeBaseQueryResult: ModelResponseGeneratorOptions["getKnowledgeBaseQueryResult"];
  declare getMCPClientWithLock: ModelResponseGeneratorOptions["getMCPClientWithLock"];
  declare getMemoriesByEntity: ModelResponseGeneratorOptions["getMemoriesByEntity"];
  declare getModelByID: ModelResponseGeneratorOptions["getModelByID"];
  declare getModelOverrideParamsByID: ModelResponseGeneratorOptions["getModelOverrideParamsByID"];
  declare getPluginByFunctionName: ModelResponseGeneratorOptions["getPluginByFunctionName"];
  declare getPluginByUUID: ModelResponseGeneratorOptions["getPluginByUUID"];
  declare getPluginOAuthConfig: ModelResponseGeneratorOptions["getPluginOAuthConfig"];
  declare getPluginSettingValuesByUUID: ModelResponseGeneratorOptions["getPluginSettingValuesByUUID"];
  declare getPluginUserCredentialsByUUID: ModelResponseGeneratorOptions["getPluginUserCredentialsByUUID"];
  declare getPostMessageReminder: ModelResponseGeneratorOptions["getPostMessageReminder"];
  declare getPrefillMessages: ModelResponseGeneratorOptions["getPrefillMessages"];
  declare getPriorityModelParams: ModelResponseGeneratorOptions["getPriorityModelParams"];
  declare getProviderWithSettingsByID: ModelResponseGeneratorOptions["getProviderWithSettingsByID"];
  declare getSystemPrompt: ModelResponseGeneratorOptions["getSystemPrompt"];
  declare id: ModelResponseGeneratorOptions["id"];
  declare loadSkillResource: ModelResponseGeneratorOptions["loadSkillResource"];
  declare metadata: NonNullable<ModelResponseGeneratorOptions["metadata"]>;
  declare onEventSent: ModelResponseGeneratorOptions["onEventSent"];
  declare onRequestPrepared: ModelResponseGeneratorOptions["onRequestPrepared"];
  declare pluginExecutionTimeout: NonNullable<
    ModelResponseGeneratorOptions["pluginExecutionTimeout"]
  >;
  declare pluginRunner: ModelResponseGeneratorOptions["pluginRunner"];
  declare remainingQueuedMessages: Message[];
  declare saveChatAttachments: ModelResponseGeneratorOptions["saveChatAttachments"];
  declare stateful: boolean;
  declare substituteConcealedTexts: ModelResponseGeneratorOptions["substituteConcealedTexts"];

  constructor({
    id,
    metadata = {},
    getPluginByUUID,
    getPluginByFunctionName,
    getModelByID,
    getProviderWithSettingsByID,
    getAgentByID,
    getAgentByName,
    getPluginSettingValuesByUUID,
    getPluginUserCredentialsByUUID,
    getPluginOAuthConfig,
    getModelOverrideParamsByID,
    getPrefillMessages,
    getSystemPrompt,
    getKnowledgeBaseIndex,
    getKnowledgeBaseQueryResult,
    getKnowledgeBaseChunksContent,
    getMemoriesByEntity,
    getPostMessageReminder,
    substituteConcealedTexts,
    getConcealPluginOutputID,
    getPriorityModelParams,
    getDefaultSystemModel,
    getMCPClientWithLock,
    checkPluginUsageLimit,
    checkTokenUsageLimit,
    getContextSummarySettings = async () => ({
      enabled: true,
      prompt: CONTEXT_LIMIT_SUMMARY_PROMPT,
    }),
    cacheController,
    blobStorageController,
    loadSkillResource,
    pluginRunner,
    onEventSent,
    onRequestPrepared,
    customLLMDependencies,
    pluginExecutionTimeout = 180_000,
    createPresignedBlobURLs,
    saveChatAttachments,
    backgroundRequestTimeout = 30_000,
    getChatAttachmentRegistry,
    streamTextDeltas = false,
  }: ModelResponseGeneratorOptions) {
    super();
    this.id = id;
    this.metadata = metadata;
    this.stateful = false;
    this.canQueueDuringGeneration = true;
    this.closed = false;
    this.emitStreamEvent = streamTextDeltas
      ? createModelResponseStreamEmitter({
          onEvent: ({ event, data }: { event: any; data: any }) => this._emitEvent(event, data),
        })
      : null;
    this.getChatAttachmentRegistry = getChatAttachmentRegistry;
    this._savedAttachments = {};
    this.getAttachmentsByIDs = async (items: string[]) => {
      const chatAttachmentRegistry = (await this.getChatAttachmentRegistry?.()) || {};
      return items
        .map((item) => this._savedAttachments[item] || chatAttachmentRegistry[item])
        .filter(Boolean);
    };
    this.pluginExecutionTimeout = pluginExecutionTimeout;
    this.backgroundRequestTimeout = backgroundRequestTimeout;
    this.backgroundRequest = null;
    this.getPluginByUUID = async (uuid: string) => {
      if (uuid === SEARCH_KB_PLUGIN.uuid) return SEARCH_KB_PLUGIN;
      if (uuid === READ_KB_DOCUMENT_PLUGIN.uuid) return READ_KB_DOCUMENT_PLUGIN;
      if (uuid === ATTACHMENTS_PLUGIN.uuid) return ATTACHMENTS_PLUGIN;
      if (uuid === MEMORY_PLUGIN_UUID) return this._memoryRuntimePlugin;
      return await getPluginByUUID!(uuid);
    };
    this.getPluginByFunctionName = getPluginByFunctionName;
    this.getPluginSettingValuesByUUID = getPluginSettingValuesByUUID;
    this.getPluginUserCredentialsByUUID = getPluginUserCredentialsByUUID;
    this.getPluginOAuthConfig = getPluginOAuthConfig;
    this.getModelByID = getModelByID;
    this.getAgentByID = getAgentByID;
    this.getModelOverrideParamsByID = getModelOverrideParamsByID;
    this.getPrefillMessages = getPrefillMessages;
    this.getAgentByName = getAgentByName;
    this.onEventSent = onEventSent;
    this.onRequestPrepared = onRequestPrepared;
    this.getSystemPrompt = getSystemPrompt;
    this.getPostMessageReminder = getPostMessageReminder;
    this.getKnowledgeBaseIndex = getKnowledgeBaseIndex;
    this.getKnowledgeBaseQueryResult = getKnowledgeBaseQueryResult;
    this.getKnowledgeBaseChunksContent = getKnowledgeBaseChunksContent;
    this.getMemoriesByEntity = getMemoriesByEntity;
    this.substituteConcealedTexts = substituteConcealedTexts;
    this.getConcealPluginOutputID = getConcealPluginOutputID;
    this.getPriorityModelParams = getPriorityModelParams;
    this.getDefaultSystemModel = getDefaultSystemModel;
    this.getMCPClientWithLock = getMCPClientWithLock;
    this.getProviderWithSettingsByID = getProviderWithSettingsByID;
    this.checkPluginUsageLimit = checkPluginUsageLimit;
    this.checkTokenUsageLimit = checkTokenUsageLimit;
    this.getContextSummarySettings = getContextSummarySettings;
    this.customLLMDependencies = customLLMDependencies;
    this.cacheController = cacheController;
    this.blobStorageController = blobStorageController;
    this.loadSkillResource = loadSkillResource;
    this.pluginRunner = pluginRunner;
    this.createPresignedBlobURLs = createPresignedBlobURLs;
    this.saveChatAttachments = saveChatAttachments;
    this.remainingQueuedMessages = [];
    this.activatedSkillNames = new Set<any>();
    this.abortController = new AbortController();
    this.dynamicContextManager = new DynamicContextManager({
      withCache: cacheController,
      signal: this.abortController.signal,
    });
    this.dynamicContextManager.onEndpointsChange((endpoints: any) => {
      this._sendEvent("dynamicContextEndpointsUpdated", endpoints);
    });
  }
  getID = () => this.id;
  getMetadata = () => this.metadata;
  isClosed = () => this.closed;
  async run(...args: any[]) {
    return run.call(this, ...args);
  }
  getFirstResponseMessage = async (
    runOptions:
      | { model: string; historyMessages: Message[] }
      | { model: string; historyMessages: any }
      | { model: string; historyMessages: { role: string; content: string }[] }
      | null
      | undefined,
  ) =>
    new Promise<any>((resolve, reject) => {
      const cleanUp = () => {
        this.off(INTERNAL_MESSAGES_ADDED, handleMessagesAdded);
        this.off("error", handleReject);
      };
      const handleMessagesAdded = (addedMessages: Message[]) => {
        cleanUp();
        this.stop();
        resolve(addedMessages[0]);
      };
      const handleReject = (error: any[]) => {
        cleanUp();
        reject(error);
      };
      this.on(INTERNAL_MESSAGES_ADDED, handleMessagesAdded);
      this.on("error", handleReject);
      this.run(runOptions);
    });
  stop = () => {
    this.abortController.abort();
    this._clearQueue();
    this._sendEvent("aborted", null);
    this._close();
  };
  _clearQueue = () => {
    this.remainingQueuedMessages = [];
    this._sendEvent("queuedMessagesChanged", this.remainingQueuedMessages);
  };
  addToQueue = (queuedMessage: any) => {
    this.remainingQueuedMessages.push(queuedMessage);
    this._sendEvent("queuedMessagesChanged", this.remainingQueuedMessages);
  };
  _checkAndExecuteTools = (...args: Parameters<typeof checkAndExecuteTools>) =>
    checkAndExecuteTools.call(this, ...args);
  _knowledgeBaseHandler = (...args: Parameters<typeof knowledgeBaseHandler>) =>
    knowledgeBaseHandler.call(this, ...args);
  _knowledgeBaseChunksContentHandler = (
    ...args: Parameters<typeof knowledgeBaseChunksContentHandler>
  ) => knowledgeBaseChunksContentHandler.call(this, ...args);
  _attachmentCmdHandler = (...args: Parameters<typeof attachmentCmdHandler>) =>
    attachmentCmdHandler.call(this, ...args);
  _toolboxHandler = (...args: Parameters<typeof toolboxHandler>) =>
    toolboxHandler.call(this, ...args);
  _getMemoryStore = async () => {
    if (!this._memoryStore) {
      this._memoryStore = await loadMemoriesForScopes({
        getMemoriesByEntity: this.getMemoriesByEntity!,
        scopes: this._memoryScopes,
      });
    }
    return this._memoryStore;
  };
  _memoryCmdHandler = (...args: Parameters<typeof memoryCmdHandler>) =>
    memoryCmdHandler.call(this, ...args);
  _rehydrateActivatedSkillsFromHistory = (historyMessages: Message[]) => {
    if (Array.isArray(historyMessages)) {
      for (const item of historyMessages) {
        if (item?.type === "tm_context_summary") {
          this.activatedSkillNames.clear();
          continue;
        }
        const loadedSkillName =
          item?.role === "tool" &&
          item?.name === LOAD_SKILL_FUNCTION &&
          item?.pluginResponse?.inputParams?.name;
        if (loadedSkillName) {
          this.activatedSkillNames.add(loadedSkillName);
        }
      }
    }
  };
  _toolErrorMessage = ({
    name,
    callID,
    message,
    pluginUUID,
  }: {
    name: string;
    callID: string;
    message: string;
    pluginUUID?: string;
  }) => ({
    ...(callID
      ? {
          tool_call_id: callID,
        }
      : {}),
    content: message,
    role: "tool",
    type: "tool-response",
    name,
    format: "error",
    uuid: uuidv4(),
    createdAt: new Date(),
    ...(pluginUUID
      ? {
          pluginUUID,
        }
      : {}),
  });
  _toolMessage = ({
    name,
    callID,
    content,
    pluginUUID,
    pluginResponse,
  }: {
    name: string;
    callID: string;
    content: any;
    pluginUUID?: string;
    pluginResponse: any;
  }) => ({
    ...(callID
      ? {
          tool_call_id: callID,
        }
      : {}),
    content,
    role: "tool",
    type: "tool-response",
    name,
    pluginResponse,
    ...(pluginUUID
      ? {
          pluginUUID,
        }
      : {}),
    createdAt: new Date(),
    uuid: uuidv4(),
  });
  _concealSkillContent = async (content: any) =>
    this.getConcealPluginOutputID ? await this.getConcealPluginOutputID(content) : content;
  _loadSkillHandler = (...args: Parameters<typeof loadSkillHandler>) =>
    loadSkillHandler.call(this, ...args);
  _readSkillResourceHandler = (...args: Parameters<typeof readSkillResourceHandler>) =>
    readSkillResourceHandler.call(this, ...args);
  _loadSkillResourceContent = async ({ skillUUID, skill, path }: ContentPart) => {
    try {
      const skillPlugin = await this.getPluginByUUID!(skillUUID);
      if (skillPlugin?.skill && this.loadSkillResource) {
        const extracted = await this.loadSkillResource({
          skillPlugin,
          path,
        });
        return buildSkillResourceContent({
          skillUUID: skillPlugin.uuid,
          skillName: skill,
          resourcePath: path,
          extracted,
        });
      }
    } catch (error) {
      console.error(`Failed to read skill resource ${skill}/${path}`, error);
    }
    return `[Skill resource not available: ${skill}/${path}]`;
  };
  _resolveSkillResources = async (items: any[]) =>
    await Promise.all(
      items.map(async (item) => {
        if (
          !Array.isArray(item.content) ||
          !item.content.some((part: ContentPart) => part?.type === SKILL_RESOURCE_TYPE)
        )
          return item;
        const resolvedContent = (
          await Promise.all(
            item.content.map((contentPart: ContentPart) =>
              contentPart?.type === SKILL_RESOURCE_TYPE
                ? this._loadSkillResourceContent(contentPart)
                : contentPart,
            ),
          )
        ).flatMap((contentPart) =>
          typeof contentPart == "string"
            ? [
                {
                  type: "text",
                  text: contentPart,
                },
              ]
            : contentPart,
        );
        return {
          ...item,
          content: resolvedContent.every((part) => part.type === "text")
            ? resolvedContent.map((part) => part.text).join("\n")
            : resolvedContent,
        };
      }),
    );
  _saveOutputAttachments = (...args: Parameters<typeof saveOutputAttachments>) =>
    saveOutputAttachments.call(this, ...args);
  _pluginHandler = (...args: Parameters<typeof pluginHandler>) => pluginHandler.call(this, ...args);
  _resolveAttachmentParamsForPlugin = (
    ...args: Parameters<typeof resolveAttachmentParamsForPlugin>
  ) => resolveAttachmentParamsForPlugin.call(this, ...args);
  _processAuthorizedResourcesBeforeExposing = (resources: any) =>
    processAuthorizedResourcesBeforeExposing.call(this, resources);
  getPluginAccessToken = async (plugin: Plugin) => {
    const pluginCredentials = await this.getPluginUserCredentialsByUUID!(plugin.uuid);
    const pluginSettingValues = await this.getPluginSettingValuesByUUID!(plugin.uuid);
    return getPluginOAuthAccessToken({
      oauthCredentials: {
        PLUGIN_OAUTH_CLIENT_ID: pluginSettingValues?.PLUGIN_OAUTH_CLIENT_ID,
        PLUGIN_OAUTH_CLIENT_SECRET: pluginSettingValues?.PLUGIN_OAUTH_CLIENT_SECRET,
      },
      oauthConfig: this.getPluginOAuthConfig
        ? await this.getPluginOAuthConfig(plugin.uuid)
        : plugin.oauthConfig,
      pluginCredentials,
      onPluginOAuthTokenRefreshed: async (refreshedTokenPayload) => {
        this._sendEvent("pluginOAuthTokenRefreshed", {
          pluginUUID: plugin.uuid,
          refreshedTokenPayload,
        });
      },
    });
  };
  _getPluginOAuthToken = async (plugin: Plugin) => {
    if (plugin.authenticationType !== "AUTH_TYPE_OAUTH") return null;
    const pluginAccessToken = await this.getPluginAccessToken(plugin);
    if (!pluginAccessToken) throw new PluginAuthRequiredError(plugin);
    return pluginAccessToken;
  };
  _appendOutputInstructions = ({
    messages,
    generationParams,
    postMessageReminder,
  }: {
    messages: Message[];
    generationParams: Record<string, any>;
    postMessageReminder: any;
  }) => {
    const messageIndex = messages.findLastIndex((message: Message) => message.role === "user");
    return messages.map((message: Message, index: number) => {
      const isTargetMessage = index === messageIndex;
      const isUserMessage = message.role === "user" && !message.type;
      if (!isTargetMessage && !isUserMessage) return message;
      const outputSettings: any =
        message.outputSettings || (isTargetMessage ? generationParams : null);
      const reminderText = [this._getOutputInstructions(outputSettings || {}), postMessageReminder]
        .filter(Boolean)
        .join("\n\n");
      return appendTextToMessage(message, reminderText);
    });
  };
  _getOutputInstructions = (chatParams: {
    outputTone: any;
    outputLanguage: any;
    outputStyle: any;
    outputFormat: any;
  }) => {
    let text = "";
    const { outputTone, outputLanguage, outputStyle, outputFormat } = chatParams;
    if (outputTone || outputLanguage || outputStyle) {
      text += `Please respond in ${[outputLanguage, outputTone ? outputTone + " tone" : "", outputStyle ? outputStyle + " style" : ""].filter(Boolean).join(", ")}.`;
    }
    if (outputFormat) {
      text += ` ${outputFormat}.`;
    }
    text = [text.trim(), getOutputCustomInstructions(chatParams)].filter(Boolean).join("\n\n");
    return text ? "\n\n" + text : "";
  };
  _convertMultiResponseMessages = async (items: any[], { modelID }: { modelID?: string } = {}) =>
    items
      .map((item) => {
        if (item.type === "tm_multi_responses") {
          const primaryResponse = item.responses.find(
            (response: any) => response.id === item.primaryResponseID,
          );
          const matchingResponse = item.responses.find(
            (response: any) => response.model === modelID,
          );
          return (primaryResponse || matchingResponse || item.responses[0]).messages;
        }
        return item;
      })
      .flat();
  _resolveAttachmentRefs = async (messages: Message[]) =>
    await resolveMessageAttachments({
      messages,
      getAttachmentsByIDs: this.getAttachmentsByIDs,
    });
  _subtituteTextFromMessages = async (items: any[]) => {
    if (!this.substituteConcealedTexts) return items;
    const isText = (part: ContentPart) => part.type === "text";
    const contentTexts = items.flatMap((item) =>
      typeof item.content == "string"
        ? [item.content]
        : Array.isArray(item.content)
          ? item.content.filter(isText).map((textPart: ContentPart) => textPart.text)
          : [],
    );
    const revealedTexts = await this.substituteConcealedTexts(contentTexts);
    let count = 0;
    const nextText = () => revealedTexts[count++];
    return items.map((item) =>
      typeof item.content == "string"
        ? {
            ...item,
            content: nextText(),
          }
        : Array.isArray(item.content)
          ? {
              ...item,
              content: item.content.map((contentPart: ContentPart) =>
                isText(contentPart)
                  ? {
                      ...contentPart,
                      text: nextText(),
                    }
                  : contentPart,
              ),
            }
          : item,
    );
  };
  _filterOutEmptySystemMessage = (items: any[]) =>
    items.filter(
      (item) =>
        item.role !== "system" ||
        (Array.isArray(item.content)
          ? item.content.some((part: ContentPart) => part.text?.trim())
          : item.content?.trim()),
    );
  _createPresignedURLsForAttachments = (
    ...args: Parameters<typeof createPresignedURLsForAttachments>
  ) => createPresignedURLsForAttachments.call(this, ...args);
  _createPresignedURLsForMessageAttachments = (items: any[]) =>
    createPresignedURLsForMessageAttachments.call(this, items);
  _cutOffContextSummaries = (items: any[]) => {
    const systemMessages = items.filter((item) => item.role === "system");
    const conversationMessages = items.filter((item) => item.role !== "system");
    const summaryMessage = conversationMessages.findLast(
      (item) => item.type === "tm_context_summary",
    );
    if (!summaryMessage) return items;
    const contextCutOffAtUUID = summaryMessage.contextSummary?.contextCutOffAtUUID;
    if (!contextCutOffAtUUID) return items;
    const conversationMessageIndex = conversationMessages.findIndex(
      (item) => item.uuid === contextCutOffAtUUID,
    );
    return conversationMessageIndex === -1
      ? items
      : [
          ...systemMessages,
          {
            uuid: uuidv4(),
            role: "user",
            content: summaryMessage.contextSummary.content,
            appliedContextSummary: summaryMessage.contextSummary,
          },
          ...conversationMessages.slice(conversationMessageIndex + 1),
        ];
  };
  _createPresignedURLsForProjectTrainingFiles = async (project: any) => {
    if (!this.createPresignedBlobURLs || !project?.settings?.files?.length) return project;
    const files = await this._createPresignedURLsForAttachments(project.settings.files);
    return {
      ...project,
      settings: {
        ...project.settings,
        files,
      },
    };
  };
  _createPresignedURLsForAgentTrainingFiles = (presignedURLs: string[]) =>
    createPresignedURLsForAgentTrainingFiles.call(this, presignedURLs);
  _sendEvent = (event: string, payload?: any) => {
    if (this.emitStreamEvent) {
      this.emitStreamEvent({
        event,
        data: payload,
      });
    } else {
      this._emitEvent(event, payload);
    }
    if (event === "messagesAdded") {
      this.emit(INTERNAL_MESSAGES_ADDED, payload);
    }
  };
  _emitEvent = (eventName: string, payload: Record<string, any>) => {
    this.emit(eventName, payload);
    if (this.onEventSent) {
      this.onEventSent(eventName, payload);
    }
  };
  _checkDuplicatePlugins = (items: any) => {
    const map = new Map<any, any>();
    for (const item of items) {
      for (const pluginFunction of getPluginFunctions(item)) {
        const id =
          pluginFunction.implementationType === "mcp"
            ? pluginFunction?.mcpDetails?.id
            : pluginFunction?.openaiSpec?.name;
        if (id) {
          if (!map.has(id)) {
            map.set(id, []);
          }
          map.get(id).push(item.title);
        }
      }
    }
    const duplicates = [];
    for (const [key, titles] of map.entries()) {
      if (titles.length > 1) {
        duplicates.push({
          name: key,
          titles,
        });
      }
    }
    return duplicates;
  };
  _extractFunctionsFromPlugin = (...args: Parameters<typeof extractFunctionsFromPlugin>) =>
    extractFunctionsFromPlugin.call(this, ...args);
  _getPluginMCPConnectorClient = async (plugin: Plugin) => {
    if (plugin.mcpDetails?.generated && plugin.mcpDetails?.connector) {
      const { url, authToken } = plugin.mcpDetails?.connector || {};
      if (!url || !authToken)
        throw new PluginMCPConnectionError(
          `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${plugin.title})`,
        );
      return new McpConnectorClient({
        url,
        authToken,
      });
    }
    {
      const { MCP_CONNECTOR_URL, MCP_CONNECTOR_AUTH_TOKEN } =
        (await this.getPluginSettingValuesByUUID!(plugin.uuid)) || {};
      if (!MCP_CONNECTOR_URL || !MCP_CONNECTOR_AUTH_TOKEN)
        throw new PluginMCPConnectionError(
          `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${plugin.title} / ${plugin.id})`,
        );
      return new McpConnectorClient({
        url: MCP_CONNECTOR_URL,
        authToken: MCP_CONNECTOR_AUTH_TOKEN,
      });
    }
  };
  _getPluginFunctionMCPServerConfigWithVariables = async ({
    plugin,
    pluginFunction,
    contextVariables,
    oauthToken,
  }: {
    plugin: Plugin;
    pluginFunction: PluginFunction;
    contextVariables: Record<string, any>;
    oauthToken: any;
  }) => {
    if (pluginFunction.mcpDetails?.generated)
      return pluginFunction.mcpDetails?.serverConfig
        ? pluginFunction.mcpDetails.serverConfig
        : null;
    const mcpServer = Object.values(pluginFunction.mcpDetails?.serverConfig?.mcpServers || {})[0];
    if (!mcpServer)
      throw new PluginMCPConnectionError(
        `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${plugin.title} / ${plugin.id})`,
      );
    const pluginSettingValues = await this.getPluginSettingValuesByUUID!(plugin.uuid);
    const variables = {
      ...contextVariables,
      ...resolveVariableDefaults(pluginSettingValues, plugin.userSettings || []),
      ...(oauthToken
        ? {
            OAUTH_PLUGIN_ACCESS_TOKEN: oauthToken,
          }
        : {}),
    };
    return parseAndReplaceJSON(JSON.stringify(mcpServer), variables);
  };
  _pollBackgroundMessageResult = () => pollBackgroundMessageResult.call(this);
  _processMessageResult = (...args: Parameters<typeof processMessageResult>) =>
    processMessageResult.call(this, ...args);
  _processMCPResponse = async ({
    mcpResponse,
    callID,
    pluginItem,
  }: {
    mcpResponse: any;
    callID: string;
    pluginItem: any;
  }) => {
    const content = mcpResponse.content || [];
    const hasStructuredText = content.some(
      (item: any) =>
        item.type === "text" && typeof item.text == "string" && item.text.trim() !== "",
    );
    const items =
      mcpResponse.structuredContent && !hasStructuredText
        ? [
            {
              type: "text",
              text: JSON.stringify(mcpResponse.structuredContent),
            },
          ]
        : [];
    return await this._processToolContentBlocks({
      content: [...content, ...items],
      callID,
      pluginItem,
      source: {
        kind: BLOCK_SOURCE.PLUGIN_OUTPUT,
        pluginUUID: pluginItem.uuid,
        pluginTitle: pluginItem.title,
        toolCallID: callID,
      },
    });
  };
  _processToolContentBlocks = (...args: Parameters<typeof processToolContentBlocks>) =>
    processToolContentBlocks.call(this, ...args);
  _checkTokenUsageLimit = async ({
    modelID,
    characterID,
  }: {
    modelID: string;
    characterID: string;
  }) => {
    if (this.checkTokenUsageLimit) {
      await this.checkTokenUsageLimit({
        modelID,
        characterID,
      });
    }
  };
  _checkAndSummarizeContextIfNeeded = (
    ...args: Parameters<typeof checkAndSummarizeContextIfNeeded>
  ) => checkAndSummarizeContextIfNeeded.call(this, ...args);
  _close = () => {
    if (!this.closed) {
      this._sendEvent("closed");
      this.closed = true;
    }
  };
  getSerializedState = () =>
    this.stateful
      ? {
          id: this.id,
          backgroundRequest: this.backgroundRequest,
          metadata: this.metadata,
        }
      : null;
  restore = async (savedState: any) => {
    this.id = savedState.id;
    this.backgroundRequest = savedState.backgroundRequest;
    this.metadata = savedState.metadata || {};
    this.stateful = true;
    return this._pollBackgroundMessageResult();
  };
}
