import {
  DynamicContextManager,
  PluginAuthRequiredError,
  PluginMCPConnectionError,
  INTERNAL_MESSAGES_ADDED,
} from "../ModelResponse.jsx";
import "../attachments/TextRangeExtractor.jsx";
import "../attachments/FileFormatAndMimeUtilities.jsx";
import "../attachments/AttachmentTextExtraction.jsx";
import "../attachments/PresignedResourceFetch.jsx";
import "../attachments/AttachmentPromptFormatter.jsx";
import "../ToolboxPayloads.jsx";
import "../state/PublicNetworkAddressValidation.jsx";
import { resolveVariableDefaults } from "../Toolbox.jsx";
import { handleMessagesGetAttachmentsByIDs } from "../chat/AttachmentReferenceResolver.jsx";
import "../attachments/AttachmentContentBuilders.jsx";
import "../attachments/AttachmentCommandRuntime.jsx";
import { getPluginFunctions, BLOCK_SOURCE } from "../ChatStorage.jsx";
import "../providers/UsageLimitUtilities.jsx";
import { McpConnectorClient } from "../plugins/McpConnectorClient.jsx";
import "../providers/GeminiRequestAdapter.jsx";
import "../chat/SystemInstructionBuilder.jsx";
import "../plugins/AttachmentParameterUtilities.jsx";
import {
  handleGetMemoriesByEntityScopes,
  MEMORY_PLUGIN_UUID,
} from "../agents/MemoryCommandRuntime.jsx";
import {
  appendTextToMessage,
  getOutputCustomInstructions,
} from "../ChatUtilities.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
  SKILL_RESOURCE_TYPE,
} from "../state/ApplicationConstants.jsx";
import EventEmitter from "eventemitter3";
import "@sentry/browser";
import { createModelResponseStreamEmitter } from "./createModelResponseStreamEmitter.jsx";
import { buildSkillResourceContent } from "./buildSkillResourceContent.jsx";
import "./runHTTPAction.jsx";
import "lodash/merge";
import { getPluginOAuthAccessToken } from "./getPluginOAuthAccessToken.jsx";
import "./pollBackgroundMessage.jsx";
import { run } from "./ModelResponseGeneratorMembers/run.jsx";
import { checkAndExecuteTools } from "./ModelResponseGeneratorMembers/checkAndExecuteTools.jsx";
import { knowledgeBaseHandler } from "./ModelResponseGeneratorMembers/knowledgeBaseHandler.jsx";
import { knowledgeBaseChunksContentHandler } from "./ModelResponseGeneratorMembers/knowledgeBaseChunksContentHandler.jsx";
import { attachmentCmdHandler } from "./ModelResponseGeneratorMembers/attachmentCmdHandler.jsx";
import { toolboxHandler } from "./ModelResponseGeneratorMembers/toolboxHandler.jsx";
import { memoryCmdHandler } from "./ModelResponseGeneratorMembers/memoryCmdHandler.jsx";
import { loadSkillHandler } from "./ModelResponseGeneratorMembers/loadSkillHandler.jsx";
import { readSkillResourceHandler } from "./ModelResponseGeneratorMembers/readSkillResourceHandler.jsx";
import { saveOutputAttachments } from "./ModelResponseGeneratorMembers/saveOutputAttachments.jsx";
import { pluginHandler } from "./ModelResponseGeneratorMembers/pluginHandler.jsx";
import { resolveAttachmentParamsForPlugin } from "./ModelResponseGeneratorMembers/resolveAttachmentParamsForPlugin.jsx";
import { processAuthorizedResourcesBeforeExposing } from "./ModelResponseGeneratorMembers/processAuthorizedResourcesBeforeExposing.jsx";
import { createPresignedURLsForAttachments } from "./ModelResponseGeneratorMembers/createPresignedURLsForAttachments.jsx";
import { createPresignedURLsForMessageAttachments } from "./ModelResponseGeneratorMembers/createPresignedURLsForMessageAttachments.jsx";
import { createPresignedURLsForAgentTrainingFiles } from "./ModelResponseGeneratorMembers/createPresignedURLsForAgentTrainingFiles.jsx";
import { extractFunctionsFromPlugin } from "./ModelResponseGeneratorMembers/extractFunctionsFromPlugin.jsx";
import { pollBackgroundMessageResult } from "./ModelResponseGeneratorMembers/pollBackgroundMessageResult.jsx";
import { processMessageResult } from "./ModelResponseGeneratorMembers/processMessageResult.jsx";
import { processToolContentBlocks } from "./ModelResponseGeneratorMembers/processToolContentBlocks.jsx";
import { checkAndSummarizeContextIfNeeded } from "./ModelResponseGeneratorMembers/checkAndSummarizeContextIfNeeded.jsx";
import { LOAD_SKILL_FUNCTION } from "../ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
import { v4 as uuidv4 } from "uuid";
import { parseAndReplaceJSON } from "../plugins/PluginVariableInterpolation.jsx";
export function createModelResponseGenerator() {
  return class ModelResponseGenerator extends EventEmitter {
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
      pluginExecutionTimeout = 18e4,
      createPresignedBlobURLs,
      saveChatAttachments,
      backgroundRequestTimeout = 3e4,
      getChatAttachmentRegistry,
      streamTextDeltas = false,
    }) {
      super();
      this.id = id;
      this.metadata = metadata;
      this.stateful = false;
      this.canQueueDuringGeneration = true;
      this.closed = false;
      this.emitStreamEvent = streamTextDeltas
        ? createModelResponseStreamEmitter({
            onEvent: ({ event, data }) => this._emitEvent(event, data),
          })
        : null;
      this.getChatAttachmentRegistry = getChatAttachmentRegistry;
      this._savedAttachments = {};
      this.getAttachmentsByIDs = async (items) => {
        const chatAttachmentRegistry =
          (await this.getChatAttachmentRegistry?.()) || {};
        return items
          .map(
            (item) =>
              this._savedAttachments[item] || chatAttachmentRegistry[item],
          )
          .filter(Boolean);
      };
      this.pluginExecutionTimeout = pluginExecutionTimeout;
      this.backgroundRequestTimeout = backgroundRequestTimeout;
      this.backgroundRequest = null;
      this.getPluginByUUID = async (uuid) =>
        uuid === SEARCH_KB_PLUGIN.uuid
          ? SEARCH_KB_PLUGIN
          : uuid === READ_KB_DOCUMENT_PLUGIN.uuid
            ? READ_KB_DOCUMENT_PLUGIN
            : uuid === ATTACHMENTS_PLUGIN.uuid
              ? ATTACHMENTS_PLUGIN
              : uuid === MEMORY_PLUGIN_UUID
                ? this._memoryRuntimePlugin
                : await getPluginByUUID(uuid);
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
      this.activatedSkillNames = new Set();
      this.abortController = new AbortController();
      this.dynamicContextManager = new DynamicContextManager({
        withCache: cacheController,
        signal: this.abortController.signal,
      });
      this.dynamicContextManager.onEndpointsChange((endpoints) => {
        this._sendEvent("dynamicContextEndpointsUpdated", endpoints);
      });
    }
    getID = () => this.id;
    getMetadata = () => this.metadata;
    isClosed = () => this.closed;
    async run(...args) {
      return run.call(this, ...args);
    }
    getFirstResponseMessage = async (runOptions) =>
      new Promise((resolve, reject) => {
        const cleanUp = () => {
          this.off(INTERNAL_MESSAGES_ADDED, handleMessagesAdded);
          this.off("error", handleReject);
        };
        const handleMessagesAdded = (addedMessages) => {
          cleanUp();
          this.stop();
          resolve(addedMessages[0]);
        };
        const handleReject = (error) => {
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
    addToQueue = (queuedMessage) => {
      this.remainingQueuedMessages.push(queuedMessage);
      this._sendEvent("queuedMessagesChanged", this.remainingQueuedMessages);
    };
    _checkAndExecuteTools = (...args) =>
      checkAndExecuteTools.call(this, ...args);
    _knowledgeBaseHandler = (...args) =>
      knowledgeBaseHandler.call(this, ...args);
    _knowledgeBaseChunksContentHandler = (...args) =>
      knowledgeBaseChunksContentHandler.call(this, ...args);
    _attachmentCmdHandler = (...args) =>
      attachmentCmdHandler.call(this, ...args);
    _toolboxHandler = (...args) => toolboxHandler.call(this, ...args);
    _getMemoryStore = async () => {
      if (!this._memoryStore) {
        this._memoryStore = await handleGetMemoriesByEntityScopes({
          getMemoriesByEntity: this.getMemoriesByEntity,
          scopes: this._memoryScopes,
        });
      }
      return this._memoryStore;
    };
    _memoryCmdHandler = (...args) => memoryCmdHandler.call(this, ...args);
    _rehydrateActivatedSkillsFromHistory = (historyMessages) => {
      if (Array.isArray(historyMessages)) {
        for (const item of historyMessages) {
          if (item?.type === "tm_context_summary") {
            this.activatedSkillNames.clear();
            continue;
          }
          const matches =
            item?.role === "tool" &&
            item?.name === LOAD_SKILL_FUNCTION &&
            item?.pluginResponse?.inputParams?.name;
          if (matches) {
            this.activatedSkillNames.add(matches);
          }
        }
      }
    };
    _toolErrorMessage = ({ name, callID, message, pluginUUID }) => ({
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
    _toolMessage = ({ name, callID, content, pluginUUID, pluginResponse }) => ({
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
    _concealSkillContent = async (content) =>
      this.getConcealPluginOutputID
        ? await this.getConcealPluginOutputID(content)
        : content;
    _loadSkillHandler = (...args) => loadSkillHandler.call(this, ...args);
    _readSkillResourceHandler = (...args) =>
      readSkillResourceHandler.call(this, ...args);
    _loadSkillResourceContent = async ({ skillUUID, skill, path }) => {
      try {
        const skillPlugin = await this.getPluginByUUID(skillUUID);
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
    _resolveSkillResources = async (items) =>
      await Promise.all(
        items.map(async (item) => {
          if (
            !Array.isArray(item.content) ||
            !item.content.some((part) => part?.type === SKILL_RESOURCE_TYPE)
          )
            return item;
          const resolvedContent = (
            await Promise.all(
              item.content.map((contentPart) =>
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
    _saveOutputAttachments = (...args) =>
      saveOutputAttachments.call(this, ...args);
    _pluginHandler = (...args) => pluginHandler.call(this, ...args);
    _resolveAttachmentParamsForPlugin = (...args) =>
      resolveAttachmentParamsForPlugin.call(this, ...args);
    _processAuthorizedResourcesBeforeExposing = (resources) =>
      processAuthorizedResourcesBeforeExposing.call(this, resources);
    getPluginAccessToken = async (plugin) => {
      const pluginCredentials = await this.getPluginUserCredentialsByUUID(
        plugin.uuid,
      );
      const pluginSettingValues = await this.getPluginSettingValuesByUUID(
        plugin.uuid,
      );
      return getPluginOAuthAccessToken({
        oauthCredentials: {
          PLUGIN_OAUTH_CLIENT_ID: pluginSettingValues?.PLUGIN_OAUTH_CLIENT_ID,
          PLUGIN_OAUTH_CLIENT_SECRET:
            pluginSettingValues?.PLUGIN_OAUTH_CLIENT_SECRET,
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
    _getPluginOAuthToken = async (plugin) => {
      if (plugin.authenticationType !== "AUTH_TYPE_OAUTH") return null;
      const pluginAccessToken = await this.getPluginAccessToken(plugin);
      if (!pluginAccessToken) throw new PluginAuthRequiredError(plugin);
      return pluginAccessToken;
    };
    _appendOutputInstructions = ({
      messages,
      generationParams,
      postMessageReminder,
    }) => {
      const messageIndex = messages.findLastIndex(
        (message) => message.role === "user",
      );
      return messages.map((message, index) => {
        const matches = index === messageIndex;
        const matches2 = message.role === "user" && !message.type;
        if (!matches && !matches2) return message;
        const outputSettings =
          message.outputSettings || (matches ? generationParams : null);
        const joined = [
          this._getOutputInstructions(outputSettings || {}),
          postMessageReminder,
        ]
          .filter(Boolean)
          .join("\n\n");
        return appendTextToMessage(message, joined);
      });
    };
    _getOutputInstructions = (chatParams) => {
      let text = "";
      const { outputTone, outputLanguage, outputStyle, outputFormat } =
        chatParams;
      if (outputTone || outputLanguage || outputStyle) {
        text += `Please respond in ${[outputLanguage, outputTone ? outputTone + " tone" : "", outputStyle ? outputStyle + " style" : ""].filter(Boolean).join(", ")}.`;
      }
      if (outputFormat) {
        text += ` ${outputFormat}.`;
      }
      text = [text.trim(), getOutputCustomInstructions(chatParams)]
        .filter(Boolean)
        .join("\n\n");
      return text ? "\n\n" + text : "";
    };
    _convertMultiResponseMessages = async (items, { modelID } = {}) =>
      items
        .map((item) => {
          if (item.type === "tm_multi_responses") {
            const found = item.responses.find(
              (response) => response.id === item.primaryResponseID,
            );
            const found2 = item.responses.find(
              (response) => response.model === modelID,
            );
            return (found || found2 || item.responses[0]).messages;
          }
          return item;
        })
        .flat();
    _resolveAttachmentRefs = async (messages) =>
      await handleMessagesGetAttachmentsByIDs({
        messages,
        getAttachmentsByIDs: this.getAttachmentsByIDs,
      });
    _subtituteTextFromMessages = async (items) => {
      if (!this.substituteConcealedTexts) return items;
      const isText = (part) => part.type === "text";
      const contentTexts = items.flatMap((item) =>
        typeof item.content == "string"
          ? [item.content]
          : Array.isArray(item.content)
            ? item.content.filter(isText).map((textPart) => textPart.text)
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
                content: item.content.map((contentPart) =>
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
    _filterOutEmptySystemMessage = (items) =>
      items.filter(
        (item) =>
          item.role !== "system" ||
          (Array.isArray(item.content)
            ? item.content.some((part) => part.text?.trim())
            : item.content?.trim()),
      );
    _createPresignedURLsForAttachments = (...args) =>
      createPresignedURLsForAttachments.call(this, ...args);
    _createPresignedURLsForMessageAttachments = (items) =>
      createPresignedURLsForMessageAttachments.call(this, items);
    _cutOffContextSummaries = (items) => {
      const filtered = items.filter((item) => item.role === "system");
      const filtered2 = items.filter((item) => item.role !== "system");
      const summaryMessage = filtered2.findLast(
        (item) => item.type === "tm_context_summary",
      );
      if (!summaryMessage) return items;
      const contextCutOffAtUUID =
        summaryMessage.contextSummary?.contextCutOffAtUUID;
      if (!contextCutOffAtUUID) return items;
      const index = filtered2.findIndex(
        (item) => item.uuid === contextCutOffAtUUID,
      );
      return index === -1
        ? items
        : [
            ...filtered,
            {
              uuid: uuidv4(),
              role: "user",
              content: summaryMessage.contextSummary.content,
              appliedContextSummary: summaryMessage.contextSummary,
            },
            ...filtered2.slice(index + 1),
          ];
    };
    _createPresignedURLsForProjectTrainingFiles = async (project) => {
      if (!this.createPresignedBlobURLs || !project?.settings?.files?.length)
        return project;
      const files = await this._createPresignedURLsForAttachments(
        project.settings.files,
      );
      return {
        ...project,
        settings: {
          ...project.settings,
          files,
        },
      };
    };
    _createPresignedURLsForAgentTrainingFiles = (presignedURLs) =>
      createPresignedURLsForAgentTrainingFiles.call(this, presignedURLs);
    _sendEvent = (event, payload) => {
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
    _emitEvent = (eventName, payload) => {
      this.emit(eventName, payload);
      if (this.onEventSent) {
        this.onEventSent(eventName, payload);
      }
    };
    _checkDuplicatePlugins = (items) => {
      const map = new Map();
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
      for (const [key, list] of map.entries()) {
        if (list.length > 1) {
          duplicates.push({
            name: key,
            titles: list,
          });
        }
      }
      return duplicates;
    };
    _extractFunctionsFromPlugin = (...args) =>
      extractFunctionsFromPlugin.call(this, ...args);
    _getPluginMCPConnectorClient = async (plugin) => {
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
          (await this.getPluginSettingValuesByUUID(plugin.uuid)) || {};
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
    }) => {
      if (pluginFunction.mcpDetails?.generated)
        return pluginFunction.mcpDetails?.serverConfig
          ? pluginFunction.mcpDetails.serverConfig
          : null;
      const mcpServer = Object.values(
        pluginFunction.mcpDetails?.serverConfig?.mcpServers || {},
      )[0];
      if (!mcpServer)
        throw new PluginMCPConnectionError(
          `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${plugin.title} / ${plugin.id})`,
        );
      const pluginSettingValues = await this.getPluginSettingValuesByUUID(
        plugin.uuid,
      );
      const options = {
        ...contextVariables,
        ...resolveVariableDefaults(
          pluginSettingValues,
          plugin.userSettings || [],
        ),
        ...(oauthToken
          ? {
              OAUTH_PLUGIN_ACCESS_TOKEN: oauthToken,
            }
          : {}),
      };
      return parseAndReplaceJSON(JSON.stringify(mcpServer), options);
    };
    _pollBackgroundMessageResult = () => pollBackgroundMessageResult.call(this);
    _processMessageResult = (...args) =>
      processMessageResult.call(this, ...args);
    _processMCPResponse = async ({ mcpResponse, callID, pluginItem }) => {
      const content = mcpResponse.content || [];
      const hasStructuredText = content.some(
        (item) =>
          item.type === "text" &&
          typeof item.text == "string" &&
          item.text.trim() !== "",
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
    _processToolContentBlocks = (...args) =>
      processToolContentBlocks.call(this, ...args);
    _checkTokenUsageLimit = async ({ modelID, characterID }) => {
      if (this.checkTokenUsageLimit) {
        await this.checkTokenUsageLimit({
          modelID,
          characterID,
        });
      }
    };
    _checkAndSummarizeContextIfNeeded = (...args) =>
      checkAndSummarizeContextIfNeeded.call(this, ...args);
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
    restore = async (savedState) => {
      this.id = savedState.id;
      this.backgroundRequest = savedState.backgroundRequest;
      this.metadata = savedState.metadata || {};
      this.stateful = true;
      return this._pollBackgroundMessageResult();
    };
  };
}
