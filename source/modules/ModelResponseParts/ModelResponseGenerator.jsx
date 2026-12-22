import {
  DynamicContextManager,
  ChatUtilitiesSection1Binding2,
  UuidUtilitiesApiBinding2,
  PluginAuthRequiredError,
  PluginMCPConnectionError,
  INTERNAL_MESSAGES_ADDED,
  PluginVariableInterpolationApiBinding2,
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
import "../Toolbox.jsx";
import "../Toolbox.jsx";
import "../Toolbox.jsx";
import "../ToolboxPayloads.jsx";
import "../ToolboxPayloads.jsx";
import "../attachments/AttachmentCommandRuntime.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import "../providers/UsageLimitUtilities.jsx";
import { McpConnectorClient } from "../plugins/McpConnectorClient.jsx";
import "../providers/GeminiRequestAdapter.jsx";
import "../providers/GeminiRequestAdapter.jsx";
import "../chat/SystemInstructionBuilder.jsx";
import "../plugins/AttachmentParameterUtilities.jsx";
import { BLOCK_SOURCE } from "../ChatStorage.jsx";
import "../agents/MemoryCommandRuntime.jsx";
import { handleGetMemoriesByEntityScopes } from "../agents/MemoryCommandRuntime.jsx";
import {
  appendTextToMessage,
  getOutputCustomInstructions,
} from "../ChatUtilities.jsx";
import { MEMORY_PLUGIN_UUID } from "../agents/MemoryCommandRuntime.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
  SKILL_RESOURCE_TYPE,
} from "../state/ApplicationConstants.jsx";
import { EventEmitter } from "../state/EventEmitterAdapter.jsx";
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
export function createModelResponseGenerator() {
  return class ModelResponseGenerator extends EventEmitter {
    constructor({
      id: id,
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
            onEvent: ({ event: event2, data }) => this._emitEvent(event2, data),
          })
        : null;
      this.getChatAttachmentRegistry = getChatAttachmentRegistry;
      this._savedAttachments = {};
      this.getAttachmentsByIDs = async (items) => {
        let value = (await this.getChatAttachmentRegistry?.()) || {};
        return items
          .map((item) => this._savedAttachments[item] || value[item])
          .filter(Boolean);
      };
      this.pluginExecutionTimeout = pluginExecutionTimeout;
      this.backgroundRequestTimeout = backgroundRequestTimeout;
      this.backgroundRequest = null;
      this.getPluginByUUID = async (value) =>
        value === SEARCH_KB_PLUGIN.uuid
          ? SEARCH_KB_PLUGIN
          : value === READ_KB_DOCUMENT_PLUGIN.uuid
            ? READ_KB_DOCUMENT_PLUGIN
            : value === ATTACHMENTS_PLUGIN.uuid
              ? ATTACHMENTS_PLUGIN
              : value === MEMORY_PLUGIN_UUID
                ? this._memoryRuntimePlugin
                : await getPluginByUUID(value);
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
      this.dynamicContextManager.onEndpointsChange((value) => {
        this._sendEvent("dynamicContextEndpointsUpdated", value);
      });
    }
    getID = () => this.id;
    getMetadata = () => this.metadata;
    isClosed = () => this.closed;
    async run(...args) {
      return run.call(this, ...args);
    }
    getFirstResponseMessage = async (value) =>
      new Promise((resolve, reject) => {
        let callback = () => {
            this.off(INTERNAL_MESSAGES_ADDED, helper);
            this.off("error", helper2);
          },
          helper = (value2) => {
            callback();
            this.stop();
            resolve(value2[0]);
          },
          helper2 = (value2) => {
            callback();
            reject(value2);
          };
        this.on(INTERNAL_MESSAGES_ADDED, helper);
        this.on("error", helper2);
        this.run(value);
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
    addToQueue = (value) => {
      this.remainingQueuedMessages.push(value);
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
      this._memoryStore ||
        (this._memoryStore = await handleGetMemoriesByEntityScopes({
          getMemoriesByEntity: this.getMemoriesByEntity,
          scopes: this._memoryScopes,
        }));
      return this._memoryStore;
    };
    _memoryCmdHandler = (...args) => memoryCmdHandler.call(this, ...args);
    _rehydrateActivatedSkillsFromHistory = (value) => {
      if (Array.isArray(value))
        for (let item of value) {
          if (item?.type === "tm_context_summary") {
            this.activatedSkillNames.clear();
            continue;
          }
          let matches =
            item?.role === "tool" &&
            item?.name === ChatUtilitiesSection1Binding2.S &&
            item?.pluginResponse?.inputParams?.name;
          matches && this.activatedSkillNames.add(matches);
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
      uuid: (0, UuidUtilitiesApiBinding2.f)(),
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
      uuid: (0, UuidUtilitiesApiBinding2.f)(),
    });
    _concealSkillContent = async (value) =>
      this.getConcealPluginOutputID
        ? await this.getConcealPluginOutputID(value)
        : value;
    _loadSkillHandler = (...args) => loadSkillHandler.call(this, ...args);
    _readSkillResourceHandler = (...args) =>
      readSkillResourceHandler.call(this, ...args);
    _loadSkillResourceContent = async ({ skillUUID, skill, path }) => {
      try {
        let value = await this.getPluginByUUID(skillUUID);
        if (value?.skill && this.loadSkillResource) {
          let value2 = await this.loadSkillResource({
            skillPlugin: value,
            path,
          });
          return buildSkillResourceContent({
            skillUUID: value.uuid,
            skillName: skill,
            resourcePath: path,
            extracted: value2,
          });
        }
      } catch (error2) {
        console.error(`Failed to read skill resource ${skill}/${path}`, error2);
      }
      return `[Skill resource not available: ${skill}/${path}]`;
    };
    _resolveSkillResources = async (items) =>
      await Promise.all(
        items.map(async (item) => {
          if (
            !Array.isArray(item.content) ||
            !item.content.some((item2) => item2?.type === SKILL_RESOURCE_TYPE)
          )
            return item;
          let items2 = (
            await Promise.all(
              item.content.map((item2) =>
                item2?.type === SKILL_RESOURCE_TYPE
                  ? this._loadSkillResourceContent(item2)
                  : item2,
              ),
            )
          ).flatMap((item2) =>
            "string" == typeof item2
              ? [
                  {
                    type: "text",
                    text: item2,
                  },
                ]
              : item2,
          );
          return {
            ...item,
            content: items2.every((item2) => "text" === item2.type)
              ? items2.map((item2) => item2.text).join("\n")
              : items2,
          };
        }),
      );
    _saveOutputAttachments = (...args) =>
      saveOutputAttachments.call(this, ...args);
    _pluginHandler = (...args) => pluginHandler.call(this, ...args);
    _resolveAttachmentParamsForPlugin = (...args) =>
      resolveAttachmentParamsForPlugin.call(this, ...args);
    _processAuthorizedResourcesBeforeExposing = (value) =>
      processAuthorizedResourcesBeforeExposing.call(this, value);
    getPluginAccessToken = async (value) => {
      let value2 = await this.getPluginUserCredentialsByUUID(value.uuid),
        value3 = await this.getPluginSettingValuesByUUID(value.uuid);
      return getPluginOAuthAccessToken({
        oauthCredentials: {
          PLUGIN_OAUTH_CLIENT_ID: value3?.PLUGIN_OAUTH_CLIENT_ID,
          PLUGIN_OAUTH_CLIENT_SECRET: value3?.PLUGIN_OAUTH_CLIENT_SECRET,
        },
        oauthConfig: this.getPluginOAuthConfig
          ? await this.getPluginOAuthConfig(value.uuid)
          : value.oauthConfig,
        pluginCredentials: value2,
        onPluginOAuthTokenRefreshed: async (value4) => {
          this._sendEvent("pluginOAuthTokenRefreshed", {
            pluginUUID: value.uuid,
            refreshedTokenPayload: value4,
          });
        },
      });
    };
    _getPluginOAuthToken = async (value) => {
      if ("AUTH_TYPE_OAUTH" !== value.authenticationType) return null;
      let value2 = await this.getPluginAccessToken(value);
      if (!value2) throw new PluginAuthRequiredError(value);
      return value2;
    };
    _appendOutputInstructions = ({
      messages,
      generationParams,
      postMessageReminder,
    }) => {
      let value = messages.findLastIndex((message) => "user" === message.role);
      return messages.map((message, index) => {
        let matches = index === value,
          matches2 = "user" === message.role && !message.type;
        if (!matches && !matches2) return message;
        let outputSettings =
            message.outputSettings || (matches ? generationParams : null),
          joined = [
            this._getOutputInstructions(outputSettings || {}),
            postMessageReminder,
          ]
            .filter(Boolean)
            .join("\n\n");
        return appendTextToMessage(message, joined);
      });
    };
    _getOutputInstructions = (value) => {
      let text = "",
        { outputTone, outputLanguage, outputStyle, outputFormat } = value;
      return ((outputTone || outputLanguage || outputStyle) &&
        (text += `Please respond in ${[outputLanguage, outputTone ? outputTone + " tone" : "", outputStyle ? outputStyle + " style" : ""].filter(Boolean).join(", ")}.`),
      outputFormat && (text += ` ${outputFormat}.`),
      (text = [text.trim(), getOutputCustomInstructions(value)]
        .filter(Boolean)
        .join("\n\n")))
        ? "\n\n" + text
        : "";
    };
    _convertMultiResponseMessages = async (items, { modelID } = {}) =>
      items
        .map((item) => {
          if ("tm_multi_responses" === item.type) {
            let found = item.responses.find(
                (response) => response.id === item.primaryResponseID,
              ),
              found2 = item.responses.find(
                (response) => response.model === modelID,
              );
            return (found || found2 || item.responses[0]).messages;
          }
          return item;
        })
        .flat();
    _resolveAttachmentRefs = async (value) =>
      await handleMessagesGetAttachmentsByIDs({
        messages: value,
        getAttachmentsByIDs: this.getAttachmentsByIDs,
      });
    _subtituteTextFromMessages = async (items) => {
      if (!this.substituteConcealedTexts) return items;
      let callback = (value) => "text" === value.type,
        value2 = items.flatMap((item) =>
          "string" == typeof item.content
            ? [item.content]
            : Array.isArray(item.content)
              ? item.content.filter(callback).map((item2) => item2.text)
              : [],
        ),
        value3 = await this.substituteConcealedTexts(value2),
        count = 0,
        callback2 = () => value3[count++];
      return items.map((item) =>
        "string" == typeof item.content
          ? {
              ...item,
              content: callback2(),
            }
          : Array.isArray(item.content)
            ? {
                ...item,
                content: item.content.map((item2) =>
                  callback(item2)
                    ? {
                        ...item2,
                        text: callback2(),
                      }
                    : item2,
                ),
              }
            : item,
      );
    };
    _filterOutEmptySystemMessage = (items) =>
      items.filter(
        (item) =>
          "system" !== item.role ||
          (Array.isArray(item.content)
            ? item.content.some((item2) => item2.text?.trim())
            : item.content?.trim()),
      );
    _createPresignedURLsForAttachments = (...args) =>
      createPresignedURLsForAttachments.call(this, ...args);
    _createPresignedURLsForMessageAttachments = (items) =>
      createPresignedURLsForMessageAttachments.call(this, items);
    _cutOffContextSummaries = (items) => {
      let filtered = items.filter((item) => "system" === item.role),
        filtered2 = items.filter((item) => "system" !== item.role),
        value = filtered2.findLast(
          (item) => "tm_context_summary" === item.type,
        );
      if (!value) return items;
      let contextCutOffAtUUID = value.contextSummary?.contextCutOffAtUUID;
      if (!contextCutOffAtUUID) return items;
      let index = filtered2.findIndex(
        (item) => item.uuid === contextCutOffAtUUID,
      );
      return -1 === index
        ? items
        : [
            ...filtered,
            {
              uuid: (0, UuidUtilitiesApiBinding2.f)(),
              role: "user",
              content: value.contextSummary.content,
              appliedContextSummary: value.contextSummary,
            },
            ...filtered2.slice(index + 1),
          ];
    };
    _createPresignedURLsForProjectTrainingFiles = async (value) => {
      if (!this.createPresignedBlobURLs || !value?.settings?.files?.length)
        return value;
      let value2 = await this._createPresignedURLsForAttachments(
        value.settings.files,
      );
      return {
        ...value,
        settings: {
          ...value.settings,
          files: value2,
        },
      };
    };
    _createPresignedURLsForAgentTrainingFiles = (value) =>
      createPresignedURLsForAgentTrainingFiles.call(this, value);
    _sendEvent = (value, value2) => {
      this.emitStreamEvent
        ? this.emitStreamEvent({
            event: value,
            data: value2,
          })
        : this._emitEvent(value, value2);
      "messagesAdded" === value && this.emit(INTERNAL_MESSAGES_ADDED, value2);
    };
    _emitEvent = (value, value2) => {
      this.emit(value, value2);
      this.onEventSent && this.onEventSent(value, value2);
    };
    _checkDuplicatePlugins = (items) => {
      let map = new Map();
      for (let item of items)
        for (let item2 of getPluginFunctions(item)) {
          let id =
            "mcp" === item2.implementationType
              ? item2?.mcpDetails?.id
              : item2?.openaiSpec?.name;
          if (id) {
            map.has(id) || map.set(id, []);
            map.get(id).push(item.title);
          }
        }
      let items2 = [];
      for (let [value, list] of map.entries())
        list.length > 1 &&
          items2.push({
            name: value,
            titles: list,
          });
      return items2;
    };
    _extractFunctionsFromPlugin = (...args) =>
      extractFunctionsFromPlugin.call(this, ...args);
    _getPluginMCPConnectorClient = async (value) => {
      if (value.mcpDetails?.generated && value.mcpDetails?.connector) {
        let { url, authToken } = value.mcpDetails?.connector || {};
        if (!url || !authToken)
          throw new PluginMCPConnectionError(
            `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${value.title})`,
          );
        return new McpConnectorClient({
          url,
          authToken,
        });
      }
      {
        let { MCP_CONNECTOR_URL, MCP_CONNECTOR_AUTH_TOKEN } =
          (await this.getPluginSettingValuesByUUID(value.uuid)) || {};
        if (!MCP_CONNECTOR_URL || !MCP_CONNECTOR_AUTH_TOKEN)
          throw new PluginMCPConnectionError(
            `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${value.title} / ${value.id})`,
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
      let value = Object.values(
        pluginFunction.mcpDetails?.serverConfig?.mcpServers || {},
      )[0];
      if (!value)
        throw new PluginMCPConnectionError(
          `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${plugin.title} / ${plugin.id})`,
        );
      let value2 = await this.getPluginSettingValuesByUUID(plugin.uuid),
        options = {
          ...contextVariables,
          ...resolveVariableDefaults(value2, plugin.userSettings || []),
          ...(oauthToken
            ? {
                OAUTH_PLUGIN_ACCESS_TOKEN: oauthToken,
              }
            : {}),
        };
      return (0, PluginVariableInterpolationApiBinding2.parseAndReplaceJSON)(
        JSON.stringify(value),
        options,
      );
    };
    _pollBackgroundMessageResult = () => pollBackgroundMessageResult.call(this);
    _processMessageResult = (...args) =>
      processMessageResult.call(this, ...args);
    _processMCPResponse = async ({ mcpResponse, callID, pluginItem }) => {
      let content = mcpResponse.content || [],
        value = content.some(
          (item) =>
            "text" === item.type &&
            "string" == typeof item.text &&
            "" !== item.text.trim(),
        ),
        items =
          mcpResponse.structuredContent && !value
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
      this.checkTokenUsageLimit &&
        (await this.checkTokenUsageLimit({
          modelID,
          characterID,
        }));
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
    restore = async (value) => {
      this.id = value.id;
      this.backgroundRequest = value.backgroundRequest;
      this.metadata = value.metadata || {};
      this.stateful = true;
      return this._pollBackgroundMessageResult();
    };
  };
}
