import {
  DynamicContextManager,
  MAX_EXECUTION_COUNT,
  getLastHumanMessage,
  resolveEffectiveAgentAndModel,
  undefinedBinding8,
  MemoryCommandRuntimeSection3Binding,
  ToolboxSection6Binding,
  undefinedBinding3,
  PluginTimeoutError,
  PluginAuthRequiredError,
  toPluginAuthRequiredDescriptor,
  PluginMCPConnectionError,
  NoMCPConnectorError,
  MCPConnectionTokenRefreshError,
  UnsupportedPluginModelError,
  INTERNAL_MESSAGES_ADDED,
  parseContentBlocksHTTPResponse,
  AuthenticationRequiredError,
  PluginOutputUploadError,
  undefinedBinding2,
  BackgroundRequestTimeoutError,
  PollAbortedError,
  undefinedBinding10,
  CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD,
} from "../ModelResponse.jsx";
import { splitLines } from "../attachments/TextRangeExtractor.jsx";
import {
  getFileFormatFromMimeType,
  DOCUMENT_FILE_FORMAT,
} from "../attachments/FileFormatAndMimeUtilities.jsx";
import { parseAttachmentWithCache } from "../attachments/AttachmentTextExtraction.jsx";
import { fetchResourceBlob } from "../attachments/PresignedResourceFetch.jsx";
import { formatAttachmentDescription } from "../attachments/AttachmentPromptFormatter.jsx";
import { ToolboxPayloads } from "../ToolboxPayloads.jsx";
import { isPublicUrl } from "../state/PublicNetworkAddressValidation.jsx";
import {
  resolveVariableDefaults,
  getPasswordVariableNames,
} from "../Toolbox.jsx";
import {
  toAttachmentReference,
  ATTACHMENT_REF_TYPE,
  handleMessagesGetAttachmentsByIDs,
} from "../chat/AttachmentReferenceResolver.jsx";
import {
  dataUrlToFile,
  getExtensionFromMimeType,
  textToBase64,
  handleNameType2,
  handleNameType,
} from "../attachments/AttachmentContentBuilders.jsx";
import { ErrorCodeView } from "../Toolbox.jsx";
import { Toolbox_W } from "../Toolbox.jsx";
import { describeToolboxSession, wrapToolboxSession } from "../Toolbox.jsx";
import {
  estimateExecutionPayloadLength,
  getMaxInlinePayloadLength,
  assertInlineContentFits,
  estimateBase64Length,
} from "../ToolboxPayloads.jsx";
import { handleFunctionNameParams } from "../ToolboxPayloads.jsx";
import {
  handleParamsGetAttachmentsByIDs,
  AttachmentCommandError,
} from "../attachments/AttachmentCommandRuntime.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { UsageLimitReachedError } from "../providers/UsageLimitUtilities.jsx";
import {
  McpConnectorFetchError,
  McpConnectorClient,
} from "../plugins/McpConnectorClient.jsx";
import { readOVERRIDEHOSTEDCOMPLETIONENDPOINT } from "../providers/GeminiRequestAdapter.jsx";
import { GeminiRequestAdapter } from "../providers/GeminiRequestAdapter.jsx";
import { SystemInstructionBuilderView } from "../chat/SystemInstructionBuilder.jsx";
import {
  annotateAttachmentParameters,
  getAttachmentParameterNames,
  collectAttachmentParameterIDs,
} from "../plugins/AttachmentParameterUtilities.jsx";
import { BLOCK_SOURCE, createMessageBlock } from "../ChatStorage.jsx";
import {
  createMemoryPlugin,
  runMemoryCommand,
} from "../agents/MemoryCommandRuntime.jsx";
import {
  getMemoryScopes,
  handleGetMemoriesByEntityScopes,
} from "../agents/MemoryCommandRuntime.jsx";
import {
  getTrainingDataQuery,
  pipeAsync,
  getToolCallsFromMessage,
  getMessageText,
  o_ as ChatUtilities_o_,
  handleQueryData,
  tryParseJson,
  hasRequiredPluginSettings,
  handlePluginFunctionPluginResponse,
  cloneValue,
  extractPluginInput,
  appendTextToMessage,
  getOutputCustomInstructions,
  handleMessagesPercentageToCompress,
} from "../ChatUtilities.jsx";
import {
  MEMORY_PLUGIN_UUID,
  MEMORY_COMMAND_FUNCTION_ID,
} from "../agents/MemoryCommandRuntime.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
  SEARCH_KB_PLUGIN_ID,
  SKILL_RESOURCE_TYPE,
  ATTACHMENT_FILE_TYPES,
  SYNCABLE_BLOCK_TYPES,
} from "../state/ApplicationConstants.jsx";
import { EventEmitter } from "../state/EventEmitterAdapter.jsx";
import { captureException, metrics } from "@sentry/browser";
import { createModelResponseStreamEmitter } from "./createModelResponseStreamEmitter.jsx";
import { buildSkillResourceContent } from "./buildSkillResourceContent.jsx";
import { runHTTPAction } from "./runHTTPAction.jsx";
import * as LodashMergeBinding from "lodash/merge";
import { getPluginOAuthAccessToken } from "./getPluginOAuthAccessToken.jsx";
import { pollBackgroundMessage } from "./pollBackgroundMessage.jsx";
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
    async run({
      model,
      agentID,
      pluginUUIDs = [],
      historyMessages,
      contextVariables,
      generationParams = {},
      project,
      userProfile,
      thinkingOptions,
      queuedMessages = [],
      queueDelaySeconds = 0,
      enableKnowledgeBase = false,
      knowledgeBaseOnlyForAgents = false,
      memorySettings = null,
      runInBackground,
      timezoneOffset,
      pluginDeadlineAt,
      enableEnhancedRendering = true,
    } = {}) {
      try {
        this._sendEvent("started");
        this._memoryProjectID = project?.id || null;
        this._memoryChatID = contextVariables?.chatID || null;
        this._memoryScopes = [];
        this._memoryAllowedScopes = [];
        this._memoryRuntimePlugin = null;
        this._memoryAgentID = null;
        this._memoryStore = null;
        let value = await this.getModelByID(
          model || (await this.getDefaultSystemModel?.()),
        );
        if (!value) {
          console.error("Model not found", model);
          this._sendEvent("error", {
            code: "model_not_found",
            message: "Model not found: " + model,
          });
          return;
        }
        let isMissing = !!value.isOrgRemoteModel,
          value2 = agentID ? await this.getAgentByID(agentID) : null;
        this._rehydrateActivatedSkillsFromHistory(historyMessages);
        if (agentID && !value2)
          return void this._sendEvent("error", {
            code: "agent_not_found",
            message: `Agent requested but not found (${agentID}). This could be because of the agent has been deleted by your admin or your data hasn't been synced to the server yet. Please try to manually sync all of your data and try again or contact support. You can also remove the AI agent from the chat to continue sending messages.`,
          });
        let items = (await this.getPrefillMessages?.()) || [],
          value3 = await this.getPostMessageReminder?.();
        this.remainingQueuedMessages = [...(queuedMessages || [])];
        this.remainingQueuedMessages.length &&
          this._sendEvent(
            "queuedMessagesChanged",
            this.remainingQueuedMessages,
          );
        let items2 = await Promise.all(
            pluginUUIDs.map(
              async (pluginUUID) => await this.getPluginByUUID(pluginUUID),
            ),
          ),
          filtered = items2.filter((item) => item?.disabled);
        if (filtered.length)
          return void this._sendEvent("error", {
            code: "plugin_disabled",
            message:
              "Some plugins are disabled by your admin and cannot be used. Please reload the page and try again. Affected plugins: " +
              filtered.map((item) => item.title).join(","),
          });
        if (items2.some((item) => !item)) {
          let filtered2 = pluginUUIDs.filter(
            (pluginUUID) =>
              !items2.filter(Boolean).find((item) => item.uuid === pluginUUID),
          );
          this._sendEvent("error", {
            code: "plugin_not_found",
            message: `Some plugins are enabled but could not be found (${filtered2.join(",")}). This could be because of your data hasn't been synced to the server yet. Please try to manually sync all of your data and try again.`,
          });
          return;
        }
        let record = {},
          items3 = [],
          count = 0;
        for (;;) {
          let options, value4;
          if (count++ >= MAX_EXECUTION_COUNT) {
            console.error("Max execution count reached");
            this.abortController.abort();
            this._sendEvent("error", {
              code: "max_execution_reached",
              message:
                "This generation has reached the maximum execution count and has been stopped to avoid potential infinity loop. Click continue if you want to resume the generation.",
            });
            return;
          }
          let items4 = [...historyMessages, ...items3],
            { message, text } = getLastHumanMessage(items4),
            inlineCharacterInfo = message?.inlineCharacterInfo,
            { effectiveAgent, effectiveModelInfo } =
              await resolveEffectiveAgentAndModel({
                agent: value2,
                modelInfo: value,
                lastUserMessage: message,
                getAgentByID: this.getAgentByID,
                getModelByID: this.getModelByID,
              }),
            id = effectiveAgent?.id || null,
            value5 = this.getProviderWithSettingsByID(
              effectiveModelInfo.providerID,
            );
          if (!!effectiveModelInfo.isOrgRemoteModel !== isMissing)
            throw Error(
              "Model source mismatch. Client-side models and server-side models cannot be mixed in the same conversation.",
            );
          let shouldQueryTrainingData = effectiveAgent
              ? getTrainingDataQuery(effectiveAgent).shouldQueryTrainingData
              : !knowledgeBaseOnlyForAgents,
            value6 = enableKnowledgeBase && shouldQueryTrainingData;
          if (
            value6 &&
            (!this.getKnowledgeBaseIndex || !this.getKnowledgeBaseQueryResult)
          )
            throw Error(
              "Knowledge base is enabled but not provided with the required functions.",
            );
          let items5 = effectiveModelInfo.pluginSupported
              ? effectiveAgent?.isEnforceAssignedPlugins
                ? await Promise.all(
                    Object.values(effectiveAgent.assignedPlugins)
                      .filter(Boolean)
                      .map(async (item) =>
                        item.uuid
                          ? await this.getPluginByUUID(item.uuid)
                          : await this.getPluginByFunctionName(item.id),
                      ),
                  )
                : items2
              : [],
            filtered2 = items5.filter(Boolean).filter(undefinedBinding8.Z);
          if (filtered2.length > undefinedBinding8.E)
            return void this._sendEvent("error", {
              code: "skills_limit_exceeded",
              message: `Too many skills enabled in this chat (${filtered2.length}/${undefinedBinding8.E}). Please disable some skills in the Plugins panel before sending another message.`,
            });
          this._advertisedSkillsByName = new Map(
            filtered2.map((item) => [item.skill?.name, item]),
          );
          let items6 =
              effectiveModelInfo.pluginSupported &&
              memorySettings &&
              this.getMemoriesByEntity
                ? getMemoryScopes({
                    memorySettings,
                    character: effectiveAgent,
                    project,
                  })
                : [],
            found = this._memoryScopes.find(({ scope }) => "agent" === scope),
            found2 = items6.find(({ scope }) => "agent" === scope);
          found?.entityID !== found2?.entityID && (this._memoryStore = null);
          this._memoryScopes = items6;
          this._memoryAllowedScopes = (0,
          MemoryCommandRuntimeSection3Binding.i)(this._memoryScopes);
          this._memoryAgentID = effectiveAgent?.id || null;
          let value7 = this._memoryScopes.length
            ? createMemoryPlugin({
                allowedScopes: this._memoryAllowedScopes,
              })
            : null;
          this._memoryRuntimePlugin = value7;
          let filtered3 = Object.values({
              ...(await this.getChatAttachmentRegistry?.()),
              ...this._savedAttachments,
            }).filter((item) => item.source?.kind !== BLOCK_SOURCE.INTERNAL),
            value8 = items5.some(
              (item) => item?.uuid === ToolboxSection6Binding.f.uuid,
            ),
            items7 = [SEARCH_KB_PLUGIN.uuid, READ_KB_DOCUMENT_PLUGIN.uuid],
            items8 = effectiveModelInfo.pluginSupported
              ? [
                  ...items5.filter((item) => !items7.includes(item?.uuid)),
                  ...(value6
                    ? [SEARCH_KB_PLUGIN, READ_KB_DOCUMENT_PLUGIN]
                    : []),
                  ...(value8 && filtered3.length > 0
                    ? [ATTACHMENTS_PLUGIN]
                    : []),
                  ...(filtered2.length > 0
                    ? [(0, undefinedBinding8.v)(filtered2)]
                    : []),
                  ...(value7 ? [value7] : []),
                ].filter(Boolean)
              : [],
            mapped = (
              await Promise.all(
                items8
                  .filter(
                    (item) =>
                      "PLUGIN_TYPE_PROVIDER_TOOL" === item.pluginType &&
                      effectiveModelInfo?.providerTools?.includes(
                        item.providerToolID,
                      ),
                  )
                  .map(async (item) =>
                    !this.checkPluginUsageLimit ||
                    (await this.checkPluginUsageLimit(item.uuid))
                      ? item
                      : null,
                  ),
              )
            )
              .filter(Boolean)
              .map((item) => item.providerToolID),
            mapped2 = (
              await Promise.all(
                items8.map(async (item) => ({
                  uuid: item.uuid,
                  extractedPluginFunctions:
                    await this._extractFunctionsFromPlugin({
                      plugin: item,
                      contextVariables,
                    }),
                })),
              )
            ).map((item) => ({
              ...item,
              extractedPluginFunctions: item.extractedPluginFunctions.map(
                (extractedPluginFunction) => ({
                  ...extractedPluginFunction,
                  extractedOpenaiSpecs:
                    extractedPluginFunction.extractedOpenaiSpecs.map(
                      (extractedOpenaiSpec) => {
                        let sliced = extractedOpenaiSpec.name
                          .replace(/[^a-zA-Z0-9_-]/g, "_")
                          .slice(0, 128);
                        return sliced !== extractedOpenaiSpec.name
                          ? (record[sliced] ||
                              (record[sliced] = extractedOpenaiSpec.name),
                            {
                              ...extractedOpenaiSpec,
                              name: sliced,
                            })
                          : extractedOpenaiSpec;
                      },
                    ),
                }),
              ),
            })),
            filtered4 = mapped2
              .map((item) =>
                item.extractedPluginFunctions
                  .map(
                    (extractedPluginFunction) =>
                      extractedPluginFunction.extractedOpenaiSpecs,
                  )
                  .flat(),
              )
              .flat()
              .filter(Boolean)
              .map((item) => {
                (item.parameters &&
                  ("object" !== item.parameters.type ||
                    item.parameters.properties)) ||
                  (item.parameters = {
                    ...item.parameters,
                    type: "object",
                    properties: {},
                  });
                return {
                  ...item,
                  parameters: annotateAttachmentParameters(item.parameters),
                };
              })
              .filter(
                (item, index, list) =>
                  list.findIndex((item2) => item2.name === item.name) ===
                    index ||
                  (console.warn(
                    `Duplicate function name detected: ${item.name}. Ignoring duplicate.`,
                  ),
                  false),
              ),
            options2 = {};
          for (let item of mapped2)
            for (let item2 of item.extractedPluginFunctions)
              for (let item3 of item2.extractedOpenaiSpecs)
                options2[item3.name] ||
                  (options2[item3.name] = {
                    pluginUUID: item.uuid,
                    pluginFunctionID: item2.id,
                    annotations: item3.annotations,
                    ...(record[item3.name]
                      ? {
                          originalFuncName: record[item3.name],
                        }
                      : {}),
                  });
          for (let [value9, value10] of Object.entries(record))
            options2[value10] || (options2[value10] = options2[value9]);
          let value11 = mapped2.some((item) =>
              item.extractedPluginFunctions.some((extractedPluginFunction) =>
                extractedPluginFunction.extractedOpenaiSpecs.some(
                  (extractedOpenaiSpec) =>
                    getAttachmentParameterNames(extractedOpenaiSpec.parameters)
                      .length > 0,
                ),
              ),
            ),
            value12 = value8 || value11,
            items9 = [
              ...(effectiveAgent?.trainingExamples?.length
                ? effectiveAgent.trainingExamples
                    .map((trainingExample) => [
                      {
                        role: "user",
                        content: trainingExample.userText,
                        type: "training-message",
                      },
                      {
                        role: "assistant",
                        type: "training-message",
                        content: trainingExample.assistantText,
                      },
                    ])
                    .flat()
                : []),
            ],
            getPriorityModelParams =
              (this.getPriorityModelParams &&
                (await this.getPriorityModelParams({
                  agent: effectiveAgent,
                  modelInfo: effectiveModelInfo,
                }))) ||
              (effectiveAgent?.isEnforceDefaultModel &&
              effectiveAgent?.isEnforceModelParameters
                ? effectiveAgent?.modelParameters
                : null) ||
              generationParams,
            SystemInstructionBuilderViewResult =
              await SystemInstructionBuilderView(
                await this.getSystemPrompt?.(),
                {
                  contextVariables: {
                    ...(contextVariables || {}),
                    lastUserMessage: text,
                  },
                  modelInfo: effectiveModelInfo,
                  character:
                    await this._createPresignedURLsForAgentTrainingFiles(
                      effectiveAgent,
                    ),
                  currentProject:
                    await this._createPresignedURLsForProjectTrainingFiles(
                      project,
                    ),
                  currentProfile: userProfile,
                  plugins: items8,
                  enableKnowledgeBase: value6,
                  dynamicContextManager: this.dynamicContextManager,
                  getKnowledgeBaseIndex: this.getKnowledgeBaseIndex,
                  getKnowledgeBaseQueryResult: this.getKnowledgeBaseQueryResult,
                  memoryStore: this._memoryScopes.length
                    ? await this._getMemoryStore()
                    : null,
                  memoryScopes: this._memoryScopes,
                  chatAttachments: value12 ? filtered3 : [],
                  cacheController: this.cacheController,
                  blobStorageController: this.blobStorageController,
                  getPluginSettingValuesByUUID:
                    this.getPluginSettingValuesByUUID,
                  timezoneOffset,
                  enableEnhancedRendering,
                },
              ),
            promptCachingSupported =
              effectiveModelInfo.promptCachingSupported &&
              getPriorityModelParams.promptCachingEnabled,
            value13 = await this._convertMultiResponseMessages(items4, {
              modelID: value.id,
            }),
            el = pipeAsync([
              this._subtituteTextFromMessages,
              this._resolveAttachmentRefs,
              this._resolveSkillResources,
              this._filterOutEmptySystemMessage,
              this._createPresignedURLsForMessageAttachments,
              (items10) =>
                items10.filter(
                  (item) =>
                    !item.contextClearedAt || "training-message" === item.type,
                ),
              this._cutOffContextSummaries,
            ]),
            list2 = await el([
              SystemInstructionBuilderViewResult,
              ...items,
              ...items9,
              ...this._appendOutputInstructions({
                messages: value13,
                generationParams,
                postMessageReminder: value3,
              }),
            ]),
            list2Entry = list2[list2.length - 1];
          if (getToolCallsFromMessage(list2Entry).length) {
            if (
              pluginDeadlineAt &&
              Date.now() >= new Date(pluginDeadlineAt).getTime()
            )
              return void this._sendEvent("continuationRequired", {
                lastMessage: items4.at(-1),
              });
            let value9 = await this._checkAndExecuteTools({
              message: list2Entry,
              plugins: items8,
              agent: effectiveAgent,
              contextVariables,
              functionNamePluginMap: options2,
              resources: {
                activeMessages: value13,
                lastUserMessage: message,
                modelInfo: effectiveModelInfo,
              },
            });
            if ("executed" === value9.state) {
              this._sendEvent("messagesAdded", value9.messages);
              items3 = [...items3, ...value9.messages];
              continue;
            }
            if (
              "wait_user_input" === value9.state ||
              "cancelled" === value9.state
            )
              break;
            throw Error("Unknown tool execution state");
          }
          let value14 = await this.getContextSummarySettings?.();
          if (value14?.enabled ?? true) {
            let value9 = await this._checkAndSummarizeContextIfNeeded({
              messages: list2,
              modelInfo: effectiveModelInfo,
              providerInfo: value5,
              characterID: id,
              contextSummarySettings: value14,
            });
            if (value9?.result === "context_summary_added") {
              this._sendEvent("messagesAdded", [value9.summaryMessage]);
              this._sendEvent("tokenUsed", {
                model: effectiveModelInfo.id,
                characterID: id,
                usage: value9.summaryMessage?.usage,
                type: "context_summary",
                recordedAt: new Date(),
              });
              items3 = [...items3, value9.summaryMessage];
              continue;
            }
            if (value9?.result === "aborted") {
              this._sendEvent("aborted");
              break;
            }
            if (value9?.result === "error") {
              let error2 = value9.error,
                code = value9.code || error2?.code,
                error =
                  "string" == typeof error2
                    ? error2
                    : error2?.error || error2?.message;
              "client_fetch_error" === code &&
                this._sendEvent("clientFetchFailed", {
                  modelID: effectiveModelInfo.id,
                });
              console.error(
                "summarization error",
                JSON.stringify({
                  code: code,
                  providerStatus: value9.providerStatus,
                }),
              );
              this._sendEvent("error", {
                code: code || "model_provider_error",
                message:
                  error ||
                  "Could not summarize the conversation to fit the context window. Please try again.",
                providerStatus: value9.providerStatus,
              });
              break;
            }
          }
          let GeminiRequestAdapterResult = GeminiRequestAdapter();
          try {
            await this._checkTokenUsageLimit({
              modelID: effectiveModelInfo.id,
              characterID: id,
            });
            options = await readOVERRIDEHOSTEDCOMPLETIONENDPOINT({
              model: effectiveModelInfo.modelID,
              modelInfo: effectiveModelInfo,
              providerInfo: value5,
              messages: list2,
              customLLMDependencies: this.customLLMDependencies,
              options: {
                ...getPriorityModelParams,
                stream: generationParams.streaming,
                contextLengthOverride: effectiveModelInfo.contextLength,
                onStreamTextChunk: (value9) => {
                  let value10 = GeminiRequestAdapterResult.trackStream(value9),
                    options3 = {
                      ...value9,
                      ...(value10
                        ? {
                            providerToolTiming: value10,
                          }
                        : {}),
                      model: effectiveModelInfo.id,
                      inlineCharacterInfo: inlineCharacterInfo,
                    };
                  this._sendEvent("streamTextChunk", options3);
                },
                signal: this.abortController.signal,
                functions: filtered4,
                providerTools: mapped,
                promptCachingEnabled: promptCachingSupported,
                onContextSkipped: (value9) => {
                  this._sendEvent("contextSkipped", value9);
                },
                onAborted: () => {
                  this._sendEvent("aborted");
                },
                onStreamError: (value9) => {
                  this._sendEvent("streamError", value9);
                },
                thinkingOptions,
                onRequestPrepared: this.onRequestPrepared,
                cacheController: this.cacheController,
                runInBackground,
                blobStorageController: this.blobStorageController,
              },
            });
            if (options?.response) {
              let value9 = GeminiRequestAdapterResult.finish();
              options = {
                ...options,
                response: {
                  ...options.response,
                  ...(value9
                    ? {
                        providerToolTiming: value9,
                      }
                    : {}),
                },
              };
            }
          } catch (error2) {
            if ("AbortError" === error2.name) break;
            throw error2;
          }
          if (!options) {
            this._sendEvent("streamTextChunk", null);
            this._sendEvent("aborted");
            return;
          }
          if (options.error) {
            this._sendEvent("streamTextChunk", null);
            "client_fetch_error" === options.code &&
              this._sendEvent("clientFetchFailed", {
                modelID: effectiveModelInfo.id,
              });
            this._sendEvent("error", {
              code: options.code || "model_provider_error",
              message: options.error,
              providerStatus: options.status,
            });
            return;
          }
          if (options.backgroundRequestID) {
            this._sendEvent("streamTextChunk", null);
            this.stateful = true;
            this.backgroundRequest = {
              id: options.backgroundRequestID,
              modelID: effectiveModelInfo.id,
              characterID: id,
              status: "started",
              inlineCharacterInfo: inlineCharacterInfo,
              functionNamePluginMap: options2,
            };
            this._sendEvent("backgroundModeStateChanged");
            await this._pollBackgroundMessageResult();
            return;
          }
          try {
            value4 = await this._processMessageResult(options, {
              modelInfo: effectiveModelInfo,
              characterID: id,
              inlineCharacterInfo: inlineCharacterInfo,
              functionNamePluginMap: options2,
            });
          } finally {
            this._sendEvent("streamTextChunk", null);
          }
          items3 = [...items3, value4];
          effectiveAgent?.isEnforceSpeechSettings &&
            effectiveAgent.speechSettings?.autoSpeech &&
            this._sendEvent("playAudioRequested", {
              messageUUID: value4.uuid,
            });
          if (!getToolCallsFromMessage(value4).length) {
            if (this.remainingQueuedMessages.length) {
              let options3 = {
                  ...this.remainingQueuedMessages.shift(),
                  uuid: (0, undefinedBinding3.f)(),
                  createdAt: new Date(),
                },
                messageText = getMessageText(options3.content),
                value9 = messageText.match(/@\[([^\]]+)\]/)?.[1],
                value10 = value9 && (await this.getAgentByName(value9));
              value10 &&
                (options3.inlineCharacterInfo = {
                  id: value10.id,
                  title: value10.title,
                });
              this._sendEvent(
                "queuedMessagesChanged",
                this.remainingQueuedMessages,
              );
              this._sendEvent("messagesAdded", [options3]);
              items3 = [...items3, options3];
              queueDelaySeconds > 0 &&
                (await new Promise((resolve) =>
                  setTimeout(resolve, 1e3 * Math.min(queueDelaySeconds, 120)),
                ));
              continue;
            }
            break;
          }
        }
        await Promise.all([]);
        this._sendEvent("finished", {
          reason: "success",
        });
      } catch (error2) {
        if ("AbortError" === error2.name) return;
        if (error2 instanceof PluginTimeoutError)
          return void this._sendEvent("error", {
            code: "plugin_timeout",
            message: error2.message,
          });
        if (error2 instanceof PluginAuthRequiredError) {
          this._sendEvent(
            "pluginAuthRequired",
            toPluginAuthRequiredDescriptor(error2.plugin),
          );
          this._sendEvent("finished", {
            reason: "wait_user_input",
          });
          return;
        }
        if (error2 instanceof PluginMCPConnectionError)
          return void this._sendEvent("error", {
            code: "plugin_mcp_connection_error",
            message: error2.message,
          });
        if (error2 instanceof NoMCPConnectorError)
          return void this._sendEvent("error", {
            code: "mcp_connector_error",
            message: error2.message,
          });
        if (error2 instanceof McpConnectorFetchError)
          return void this._sendEvent("error", {
            code: "mcp_connector_fetch_error",
            message: error2.message,
          });
        if (error2 instanceof MCPConnectionTokenRefreshError)
          return void this._sendEvent("error", {
            code: "mcp_token_refresh_error",
            message: `MCP connection "${error2.connectionName}" failed to refresh its authentication token. Please disable this MCP connection and try again, or reconnect it in the MCP settings.`,
          });
        if (error2 instanceof UnsupportedPluginModelError)
          return void this._sendEvent("error", {
            code: "unsupported_plugin_model",
            message: error2.message,
          });
        if (error2 instanceof UsageLimitReachedError)
          return void this._sendEvent("error", {
            code: "reached_limit",
            message: error2.message,
          });
        console.error("ModelResponseGenerator error:", error2);
        console.error(
          "ModelResponseGenerator stringified error:",
          JSON.stringify({
            message: error2?.message,
            stack: error2?.stack,
            name: error2?.name,
            cause: error2?.cause,
          }),
        );
        this._sendEvent("error", {
          code: "internal",
          message:
            "Internal error. Please try again or contact support if the error persists. Technical details: " +
            error2.message,
        });
        captureException(
          Error("ModelResponseGeneratorError: " + error2.message, {
            cause: error2,
          }),
        );
      } finally {
        this._close();
      }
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
    _checkAndExecuteTools = async ({
      message,
      plugins,
      agent,
      contextVariables,
      functionNamePluginMap,
      resources: { activeMessages, lastUserMessage, modelInfo },
    }) => {
      let setIntervalResult,
        toolCallsFromMessage = getToolCallsFromMessage(message);
      class f extends Error {}
      let promise = new Promise((resolve, reject) => {
          setIntervalResult = setInterval(() => {
            if (this.abortController.signal.aborted) {
              reject(new f());
              clearInterval(setIntervalResult);
            }
          }, 200);
        }),
        _ = new Promise((resolve, reject) =>
          setTimeout(
            () =>
              reject(
                new PluginTimeoutError(
                  `The plugins you are using are taking too long to respond (maximum ${Math.round(this.pluginExecutionTimeout / 1e3)} seconds). Please try again or contact support if the issue persists.`,
                ),
              ),
            this.pluginExecutionTimeout,
          ),
        );
      try {
        let items = await Promise.race([
          promise,
          _,
          Promise.all(
            toolCallsFromMessage.map(async (item) => {
              if (modelInfo && !modelInfo.pluginSupported)
                throw new UnsupportedPluginModelError(
                  "Plugins aren't supported for the current model. Select a compatible model to enable this feature.",
                );
              let arguments2 = item.function.arguments,
                originalFuncName =
                  functionNamePluginMap[item.function.name]?.originalFuncName ||
                  item.function.name,
                pluginUUID =
                  functionNamePluginMap[originalFuncName]?.pluginUUID,
                callback = async () => {
                  let value =
                    pluginUUID &&
                    plugins.find((plugin) => plugin.uuid === pluginUUID);
                  if (!value)
                    throw Error(
                      `Handler for function ${originalFuncName} not found.`,
                    );
                  let _ = {
                      [SEARCH_KB_PLUGIN.uuid]: {
                        [SEARCH_KB_PLUGIN.id]: this._knowledgeBaseHandler,
                      },
                      [READ_KB_DOCUMENT_PLUGIN.uuid]: {
                        [READ_KB_DOCUMENT_PLUGIN.id]:
                          this._knowledgeBaseChunksContentHandler,
                      },
                      [ATTACHMENTS_PLUGIN.uuid]: {
                        [ATTACHMENTS_PLUGIN.id]: this._attachmentCmdHandler,
                      },
                      [ToolboxSection6Binding.f.uuid]: Object.fromEntries(
                        ToolboxSection6Binding.f.pluginFunctions.map(
                          (pluginFunction) => [
                            pluginFunction.openaiSpec.name,
                            this._toolboxHandler,
                          ],
                        ),
                      ),
                      [undefinedBinding8.n]: {
                        [undefinedBinding8.S]: this._loadSkillHandler,
                        [undefinedBinding8.t]: this._readSkillResourceHandler,
                      },
                      [MEMORY_PLUGIN_UUID]: {
                        [MEMORY_COMMAND_FUNCTION_ID]: this._memoryCmdHandler,
                      },
                    },
                    callback2 =
                      _[value.uuid]?.[originalFuncName] || this._pluginHandler;
                  if (
                    this.checkPluginUsageLimit &&
                    !(await this.checkPluginUsageLimit(pluginUUID))
                  )
                    return this._toolErrorMessage({
                      name: item.function.name,
                      callID: item.id,
                      message: `Error: Plugin "${value.title || value.id}" has reached its usage limit. Please try again later.`,
                      pluginUUID: value.uuid,
                    });
                  let pluginFunctions = getPluginFunctions(value),
                    filtered = pluginFunctions
                      .map((pluginFunction) => pluginFunction.openaiSpec?.name)
                      .filter(Boolean),
                    value2 = activeMessages.findLast(
                      (activeMessage) =>
                        "tool" === activeMessage.role &&
                        activeMessage.pluginResponse &&
                        !["respond_to_ai", "hidden"].includes(
                          activeMessage.pluginResponse.type ||
                            activeMessage.format,
                        ) &&
                        ((value.uuid &&
                          value.uuid === activeMessage.pluginUUID) ||
                          (!activeMessage.pluginUUID &&
                            [value.id, ...filtered].includes(
                              activeMessage.name,
                            ))),
                    ),
                    found = pluginFunctions.find(
                      (pluginFunction) =>
                        pluginFunction.id ===
                        functionNamePluginMap[originalFuncName]
                          .pluginFunctionID,
                    );
                  return await callback2({
                    callID: item.id,
                    plugin: value,
                    targetPluginFunction: found,
                    name: originalFuncName,
                    params: arguments2,
                    contextVariables,
                    agent,
                    modelInfo,
                    resources: {
                      lastUserMessage,
                      previousRunOutput: ChatUtilities_o_(value2),
                    },
                  });
                },
                _ = Date.now(),
                object = await callback(),
                now = Date.now();
              return ((object && "object" == typeof object) ||
                (console.error(
                  `Plugin (${item.function.name}) response is not valid:`,
                  typeof object,
                ),
                (object = this._toolErrorMessage({
                  name: item.function.name,
                  callID: item.id,
                  message: "Error: Plugin response is not valid",
                  pluginUUID: pluginUUID,
                }))),
              "tool-response" === object.type)
                ? {
                    ...object,
                    toolExecution: {
                      startedAt: _,
                      finishedAt: now,
                    },
                  }
                : object;
            }),
          ),
        ]);
        clearInterval(setIntervalResult);
        if (items.some((item) => item?.type === "wait_user_input"))
          return {
            state: "wait_user_input",
          };
        return {
          state: "executed",
          messages: items.filter(Boolean),
        };
      } catch (error2) {
        if (error2 instanceof f) {
          this._sendEvent("toolAborted", null);
          return {
            state: "cancelled",
          };
        }
        throw error2;
      }
    };
    _knowledgeBaseHandler = async ({ callID, params, agent }) => {
      let callback = (value) =>
        this._toolErrorMessage({
          name: SEARCH_KB_PLUGIN.id,
          callID,
          message:
            value ||
            "Unable to search for training data. Please try again or contact support.",
        });
      try {
        let query = JSON.parse(params).query,
          { tags } = getTrainingDataQuery(agent),
          value = await this.getKnowledgeBaseQueryResult({
            query,
            tags,
          });
        return this._toolMessage({
          name: SEARCH_KB_PLUGIN_ID,
          callID,
          content: value,
          pluginResponse: handleQueryData({
            query,
            data: value,
          }),
        });
      } catch (error2) {
        console.error("knowledge base error", error2);
        return callback();
      }
    };
    _knowledgeBaseChunksContentHandler = async ({ callID, params }) => {
      let callback = (value) =>
        this._toolErrorMessage({
          name: READ_KB_DOCUMENT_PLUGIN.id,
          callID,
          message:
            value ||
            "Unable to get chunks content from the knowledge base. Please try again or contact support.",
        });
      try {
        let parsed = JSON.parse(params),
          { documentID, chunkIndex, chunkCount } = parsed,
          value = await this.getKnowledgeBaseChunksContent({
            documentID,
            chunkIndex,
            chunkCount,
          });
        return this._toolMessage({
          name: READ_KB_DOCUMENT_PLUGIN.id,
          callID,
          content: value,
          pluginResponse: {
            options: null,
            type: "respond_to_ai",
            inputParams: parsed,
          },
        });
      } catch (error2) {
        console.error("knowledge base chunk content error", error2);
        return callback();
      }
    };
    _attachmentCmdHandler = async ({ callID, params, modelInfo }) => {
      let tryParseJsonResult =
        "string" == typeof params ? tryParseJson(params) : params;
      try {
        let handleParamsGetAttachmentsByIDsResult =
          await handleParamsGetAttachmentsByIDs({
            params: tryParseJsonResult,
            getAttachmentsByIDs: async (value) =>
              await this._createPresignedURLsForAttachments(
                await this.getAttachmentsByIDs(value),
              ),
            modelInfo,
            cacheController: this.cacheController,
            blobStorageController: this.blobStorageController,
          });
        return this._toolMessage({
          name: ATTACHMENTS_PLUGIN.id,
          callID,
          content: handleParamsGetAttachmentsByIDsResult,
          pluginUUID: ATTACHMENTS_PLUGIN.uuid,
          pluginResponse: {
            type: "respond_to_ai",
            inputParams: tryParseJsonResult,
          },
        });
      } catch (error2) {
        error2 instanceof AttachmentCommandError ||
          console.error("attachment_cmd error", error2);
        return this._toolErrorMessage({
          name: ATTACHMENTS_PLUGIN.id,
          callID,
          message:
            error2 instanceof AttachmentCommandError
              ? error2.message
              : "Unable to run the attachment command. Please try again.",
          pluginUUID: ATTACHMENTS_PLUGIN.uuid,
        });
      }
    };
    _toolboxHandler = async ({
      callID,
      params,
      modelInfo,
      targetPluginFunction,
    }) => {
      let value, handleFunctionNameParamsResult, describeToolboxSessionResult;
      try {
        value = "string" == typeof params ? JSON.parse(params) : params;
        if ("string" != typeof value?.code || !value.code.trim())
          throw Error("Toolbox requires a non-empty code string.");
        if (
          void 0 !== value.session_id &&
          ("string" != typeof value.session_id || !value.session_id)
        )
          throw Error("session_id must be a non-empty string.");
        if (!this.pluginRunner?.runPlugin)
          throw Error("Toolbox is unavailable in this environment.");
        if (
          void 0 !== value.attachmentIDs &&
          (!Array.isArray(value.attachmentIDs) ||
            value.attachmentIDs.some(
              (attachmentID) =>
                "string" != typeof attachmentID || !attachmentID,
            ))
        )
          throw Error("attachmentIDs must be an array of attachment IDs.");
        let value2 = await this.getPluginSettingValuesByUUID?.(
            ToolboxSection6Binding.f.uuid,
          ),
          { libraries } = (handleFunctionNameParamsResult =
            await handleFunctionNameParams({
              functionName: targetPluginFunction.openaiSpec.name,
              params: value,
            })),
          estimateExecutionPayloadLengthResult = estimateExecutionPayloadLength(
            handleFunctionNameParamsResult,
          ),
          maxInlinePayloadLength = getMaxInlinePayloadLength({
            runsOnServer: false,
          }),
          value3 = await this._resolveAttachmentParamsForPlugin({
            parameters: targetPluginFunction.openaiSpec.parameters,
            params: value,
            inlineContent: true,
            validateInlineContentLength: (value4) =>
              assertInlineContentFits({
                attachmentsLength: value4,
                executionLength: estimateExecutionPayloadLengthResult,
                maxRequestLength: maxInlinePayloadLength,
              }),
          }),
          _ = await this.pluginRunner.runPlugin({
            id: callID,
            name: targetPluginFunction.openaiSpec.name,
            code: handleFunctionNameParamsResult.code,
            params: JSON.stringify(handleFunctionNameParamsResult.params),
            userSettings: {},
            libraries,
            authorizedResources: {
              attachments: value3,
              libraryCode: libraries.map(({ code }) => code).join("\n;\n"),
              libraryEntries: libraries.map(({ name, hash, code }) => ({
                name,
                hash,
                length: code.length,
              })),
            },
            session: {
              id: value.session_id,
              runtime: handleFunctionNameParamsResult.language,
            },
            networkAccess: value2?.networkAccess === "Enabled",
            timeout: this.pluginExecutionTimeout,
          });
        describeToolboxSessionResult = describeToolboxSession({
          session: _?.session,
          response: _?.response,
          language: handleFunctionNameParamsResult.language,
        });
        if (_?.error)
          throw (
            _.errorDetails || {
              name: _.error.name || "Error",
              message: _.error.message || String(_.error),
            }
          );
        if (_?.response?.error) throw _.response.error;
        if (!Array.isArray(_?.response?.content))
          throw Error("Toolbox returned invalid content.");
        let items = await this._processToolContentBlocks({
          content: Toolbox_W(_.response.content),
          callID,
          pluginItem: ToolboxSection6Binding.f,
          source: {
            kind: BLOCK_SOURCE.ASSISTANT_OUTPUT,
            model: modelInfo?.id,
          },
        });
        describeToolboxSessionResult &&
          items.push({
            type: "text",
            text: wrapToolboxSession(describeToolboxSessionResult),
          });
        let items2 = [];
        return this._toolMessage({
          name: targetPluginFunction.openaiSpec.name,
          callID,
          content: items,
          pluginUUID: ToolboxSection6Binding.f.uuid,
          pluginResponse: {
            type: "respond_to_ai",
            inputParams: value,
            ...(items2.length
              ? {
                  files: items2,
                }
              : {}),
          },
        });
      } catch (error2) {
        let ErrorCodeViewResult = await ErrorCodeView({
          error: error2,
          code: value?.code,
          language: handleFunctionNameParamsResult?.language,
        });
        describeToolboxSessionResult &&
          (ErrorCodeViewResult += `

${wrapToolboxSession(describeToolboxSessionResult)}`);
        return this._toolErrorMessage({
          name: targetPluginFunction.openaiSpec.name,
          callID,
          message: ErrorCodeViewResult,
          pluginUUID: ToolboxSection6Binding.f.uuid,
        });
      }
    };
    _getMemoryStore = async () => {
      this._memoryStore ||
        (this._memoryStore = await handleGetMemoriesByEntityScopes({
          getMemoriesByEntity: this.getMemoriesByEntity,
          scopes: this._memoryScopes,
        }));
      return this._memoryStore;
    };
    _memoryCmdHandler = async ({ callID, params }) => {
      try {
        let runMemoryCommandResult = runMemoryCommand({
          store: await this._getMemoryStore(),
          params,
          scopes: this._memoryScopes,
          sourceChatID: this._memoryChatID,
          agentID: this._memoryAgentID,
          projectID: this._memoryProjectID,
          allowedScopes: this._memoryAllowedScopes,
        });
        if (runMemoryCommandResult.store) {
          this._memoryStore = runMemoryCommandResult.store;
          this._sendEvent("memoryUpdated", {
            action: runMemoryCommandResult.action,
            memory: runMemoryCommandResult.memory,
          });
        }
        return this._toolMessage({
          name: MEMORY_COMMAND_FUNCTION_ID,
          callID,
          content: runMemoryCommandResult.content,
          pluginUUID: MEMORY_PLUGIN_UUID,
          pluginResponse: {
            type: "respond_to_ai",
            inputParams:
              "string" == typeof params ? tryParseJson(params) : params,
          },
        });
      } catch (error2) {
        console.error("memory command error", error2);
        return this._toolErrorMessage({
          name: MEMORY_COMMAND_FUNCTION_ID,
          callID,
          message: error2.message || "Unable to run memory command.",
          pluginUUID: MEMORY_PLUGIN_UUID,
        });
      }
    };
    _rehydrateActivatedSkillsFromHistory = (value) => {
      if (Array.isArray(value))
        for (let item of value) {
          if (item?.type === "tm_context_summary") {
            this.activatedSkillNames.clear();
            continue;
          }
          let matches =
            item?.role === "tool" &&
            item?.name === undefinedBinding8.S &&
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
      uuid: (0, undefinedBinding3.f)(),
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
      uuid: (0, undefinedBinding3.f)(),
    });
    _concealSkillContent = async (value) =>
      this.getConcealPluginOutputID
        ? await this.getConcealPluginOutputID(value)
        : value;
    _loadSkillHandler = async ({ callID, params }) => {
      let name,
        callback = (value) =>
          this._toolErrorMessage({
            name: undefinedBinding8.S,
            callID,
            message: value,
          });
      try {
        ({ name } = JSON.parse(params || "{}"));
      } catch (error2) {
        return callback("Invalid JSON arguments for load_skill.");
      }
      if ("string" != typeof name || 0 === name.length)
        return callback("load_skill requires a non-empty `name` argument.");
      let value2 = this._advertisedSkillsByName?.get(name) || null;
      if (!value2)
        return callback(
          `Skill "${name}" is not available in this conversation. Choose one of the skills listed in the system prompt.`,
        );
      let callback2 = async (value) =>
        this._toolMessage({
          name: undefinedBinding8.S,
          callID,
          content: await this._concealSkillContent(value),
          pluginUUID: undefinedBinding8.n,
          pluginResponse: {
            options: null,
            type: "respond_to_ai",
            inputParams: {
              name,
            },
          },
        });
      if (this.activatedSkillNames.has(name))
        return callback2(`<skill_content name="${name}" status="already_loaded">
Skill "${name}" was already loaded earlier in this conversation. Refer to the previous tool message for its instructions.
</skill_content>`);
      this.activatedSkillNames.add(name);
      let skill = value2.skill || {},
        items = Array.isArray(skill.resourcesIndex) ? skill.resourcesIndex : [],
        items2 = ["", `Skill scope: skill://${name}`];
      items.length > 0
        ? items2.push(
            "Resource paths are relative to this scope. Use read_skill_resource to load any of the following resources on demand:",
            "<skill_resources>",
            ...items.map((item) => {
              let text =
                "number" == typeof item?.size ? ` size="${item.size}"` : "";
              return `  <file path="${item?.path || ""}"${text} />`;
            }),
            "</skill_resources>",
          )
        : items2.push("This skill bundles no additional resources.");
      return callback2(
        [
          `<skill_content name="${name}">`,
          skill.body || "",
          ...items2,
          "</skill_content>",
        ].join("\n"),
      );
    };
    _readSkillResourceHandler = async ({ callID, params }) => {
      let text,
        text2,
        callback = (value) =>
          this._toolErrorMessage({
            name: undefinedBinding8.t,
            callID,
            message: value,
          });
      try {
        let parsed = JSON.parse(params || "{}");
        text = parsed.skill;
        text2 = parsed.path;
      } catch (error2) {
        return callback("Invalid JSON arguments for read_skill_resource.");
      }
      if ("string" != typeof text || 0 === text.length)
        return callback("read_skill_resource requires a `skill` argument.");
      if ("string" != typeof text2 || 0 === text2.length)
        return callback("read_skill_resource requires a `path` argument.");
      let value2 = this._advertisedSkillsByName?.get(text) || null;
      if (!value2)
        return callback(
          `Skill "${text}" is not available in this conversation.`,
        );
      if (!this.activatedSkillNames.has(text))
        return callback(
          `Skill "${text}" has not been activated yet. Call load_skill first, then read its resources.`,
        );
      if (!this.loadSkillResource)
        return callback(
          "Skill resource loading is not configured for this context.",
        );
      try {
        await this.loadSkillResource({
          skillPlugin: value2,
          path: text2,
        });
      } catch (error2) {
        console.error(`Failed to read skill resource ${text}/${text2}`, error2);
        return callback(
          `Failed to read "${text2}" from skill "${text}": ` +
            (error2?.message || String(error2)),
        );
      }
      return this._toolMessage({
        name: undefinedBinding8.t,
        callID,
        content: [
          {
            type: SKILL_RESOURCE_TYPE,
            skillUUID: value2.uuid,
            skill: text,
            path: text2,
          },
        ],
        pluginUUID: undefinedBinding8.n,
        pluginResponse: {
          options: null,
          type: "respond_to_ai",
          inputParams: {
            skill: text,
            path: text2,
          },
        },
      });
    };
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
    _saveOutputAttachments = async ({ blocks, source }) => {
      if (!Array.isArray(blocks))
        return {
          blocks,
          records: [],
        };
      let items = [],
        items2 = [];
      for (let block of blocks) {
        if (!ATTACHMENT_FILE_TYPES.includes(block?.type)) {
          items2.push(block);
          continue;
        }
        if (block.metadata?.base64)
          try {
            dataUrlToFile(block.metadata.base64);
          } catch (error2) {
            console.error(
              "Discarding invalid inline base64 content block",
              error2,
            );
            metrics.count("invalid_inline_base64_content_block", 1);
            continue;
          }
        let messageBlock = createMessageBlock({
          block: block,
          source,
        });
        items.push(messageBlock);
        items2.push(toAttachmentReference(messageBlock));
      }
      if (!items.length)
        return {
          blocks: items2,
          records: items,
        };
      let items3 = (await this.saveChatAttachments?.(items)) || items;
      for (let item of items3) this._savedAttachments[item.id] = item;
      return {
        blocks: items2,
        records: items3,
      };
    };
    _pluginHandler = async ({
      callID,
      plugin,
      targetPluginFunction,
      name,
      params,
      contextVariables,
      agent,
      resources: { lastUserMessage, previousRunOutput },
    }) => {
      try {
        let options,
          text,
          value = await this.getPluginSettingValuesByUUID(plugin.uuid),
          _ = {
            ...resolveVariableDefaults(value, plugin.userSettings || []),
            OAUTH_PLUGIN_ACCESS_TOKEN: "",
            USER_ID: contextVariables?.USER_ID,
            CHAT_ID: contextVariables?.CHAT_ID,
          },
          value2 = await this._getPluginOAuthToken(plugin);
        value2 && (_.OAUTH_PLUGIN_ACCESS_TOKEN = value2);
        let {
          implementationType,
          openaiSpec,
          httpAction,
          code,
          networkAccess = true,
          mcpDetails,
          mcpConnectionID,
        } = targetPluginFunction;
        if ("http" === implementationType)
          try {
            if (
              !hasRequiredPluginSettings(plugin, {
                userPluginSettings: {
                  [plugin.uuid]: value,
                  [plugin.id]: value,
                },
              })
            )
              throw Error(
                `Missing required settings for plugin ${plugin.title}. Please set up the missing settings and try again.`,
              );
            let runHTTPActionResult = await runHTTPAction(
              httpAction,
              (0, LodashMergeBinding.default)(JSON.parse(params), _),
              {
                passwordVariableNames: getPasswordVariableNames(
                  plugin.userSettings,
                ),
                preRunCheck: async (value3) => {
                  if (!(await isPublicUrl(value3.url))) {
                    console.error(
                      "error checking endpoint run plugins",
                      ToolboxPayloads(value3.url),
                    );
                    throw Error("Invalid endpoint");
                  }
                },
              },
            );
            options = {
              response:
                "content_blocks" === targetPluginFunction.outputType
                  ? parseContentBlocksHTTPResponse(runHTTPActionResult)
                  : runHTTPActionResult,
            };
          } catch (error2) {
            console.error("plugin run error:", error2);
            options = {
              error: "Plugin Error: " + error2.message,
            };
          }
        else if ("mcp" === implementationType) {
          let value3,
            value4,
            value5 = await this._getPluginMCPConnectorClient(plugin);
          try {
            value3 = JSON.parse(params);
          } catch (error2) {
            throw Error("Invalid JSON format for params: " + error2.message);
          }
          try {
            value4 = await value5.callTool({
              serverID:
                mcpDetails?.staticServerID ||
                `${plugin.uuid}_${mcpDetails?.id}`,
              serverConfig:
                await this._getPluginFunctionMCPServerConfigWithVariables({
                  plugin,
                  pluginFunction: targetPluginFunction,
                  contextVariables,
                  oauthToken: value2,
                }),
              name,
              params: value3,
            });
          } catch (error2) {
            console.error("MCP plugin run error:", error2);
            throw new PluginMCPConnectionError(
              "MCP plugin run error: " + error2.message,
            );
          }
          options = {
            response: {
              content: await this._processMCPResponse({
                mcpResponse: value4,
                callID,
                pluginItem: plugin,
              }),
            },
          };
        } else if ("mcp_http" === implementationType) {
          let value3, value4;
          try {
            value3 = JSON.parse(params);
          } catch (error2) {
            throw Error("Invalid JSON format for params: " + error2.message);
          }
          if (!this.getMCPClientWithLock)
            throw new PluginMCPConnectionError(
              "Remote MCP connection is not supported for this session",
            );
          try {
            value4 = await this.getMCPClientWithLock(
              mcpConnectionID,
              async (value5) =>
                await value5.runTool({
                  name,
                  params: value3,
                }),
            );
          } catch (error2) {
            if (error2 instanceof AuthenticationRequiredError)
              throw new PluginMCPConnectionError(
                `Authentication failed for MCP connection "${plugin.title}". Check its settings or disable it, then try again.`,
              );
            throw error2;
          }
          options = {
            response: {
              content: await this._processMCPResponse({
                mcpResponse: value4,
                callID,
                pluginItem: plugin,
              }),
            },
          };
        } else {
          if (!this.pluginRunner) throw Error("pluginRunner is not provided");
          if ("boolean" != typeof networkAccess)
            throw Error("networkAccess must be a boolean.");
          let value3 = await this._processAuthorizedResourcesBeforeExposing({
            ...((plugin.permissions || []).includes("read_user_message")
              ? {
                  userMessage: lastUserMessage,
                }
              : {}),
            previousRunOutput,
            ...((plugin.permissions || []).includes("read_active_agent")
              ? {
                  agent: {
                    id: agent.id,
                    title: agent.title,
                  },
                }
              : {}),
          });
          (plugin.permissions || []).includes("read_chat_attachments") &&
            (value3.attachments = await this._resolveAttachmentParamsForPlugin({
              parameters: openaiSpec?.parameters,
              params: tryParseJson(params),
              inlineContent: !networkAccess,
            }));
          options = await this.pluginRunner.runPlugin({
            id: callID,
            name: openaiSpec.name,
            code,
            params,
            userSettings: _,
            authorizedResources: value3,
            networkAccess,
            timeout: this.pluginExecutionTimeout,
          });
        }
        if (options.error) throw Error(options.error);
        let { outputType, response } = handlePluginFunctionPluginResponse({
            pluginFunction: targetPluginFunction,
            pluginResponse: options.response,
          }),
          text2 =
            "content_blocks" === outputType ? "respond_to_ai" : outputType;
        if (!text2)
          throw Error(
            "Plugin output type can't be determined. Please check the plugin configuration or contact the plugin's developer.",
          );
        let text3 = void 0 === response ? "[Empty]" : response;
        if ("render_markdown" === text2)
          text = "The output has been rendered to the user in markdown format.";
        else if ("render_html" === text2)
          text = "The output has been rendered to the user in HTML format.";
        else if ("cards" === text2)
          text =
            "The tool output has already been displayed to the user directly below the tool call. Do NOT repeat, embed, or link the output again in your reply; only add a short comment if needed.";
        else if ("respond_to_ai" === text2) {
          if (
            "mcp" === implementationType ||
            "mcp_http" === implementationType
          ) {
            text = response.content || [];
            text3 = void 0;
          } else if ("content_blocks" === outputType) {
            if (
              !Array.isArray(response?.content) ||
              response.content.some(
                (item) => !item || "string" != typeof item.type,
              )
            )
              throw Error(
                "Structured output must be an object with a content array of blocks, each with a type.",
              );
            text = await this._processToolContentBlocks({
              content: response.content,
              callID,
              pluginItem: plugin,
              source: {
                kind: BLOCK_SOURCE.PLUGIN_OUTPUT,
                pluginUUID: plugin.uuid,
                pluginTitle: plugin.title,
                toolCallID: callID,
              },
            });
            text3 = void 0;
          } else {
            text =
              "string" == typeof response
                ? response
                : JSON.stringify(response, null, 2) || "";
            "string" == typeof response && (text3 = void 0);
          }
        } else text = "Error: Invalid output type";
        let items = [];
        if (
          "cards" === text2 &&
          (response.cards || []).filter(
            (item) =>
              "image" === item.type &&
              item.image?.url?.startsWith("data:image/") &&
              !item.image?.syncedAt,
          ).length
        )
          try {
            let mapped = response.cards.map((card) => {
                if (
                  "image" !== card.type ||
                  !card.image?.url?.startsWith("data:image/")
                )
                  return card;
                let text4 =
                    "string" == typeof card.image.filename &&
                    card.image.filename.trim()
                      ? card.image.filename
                          .trim()
                          .replace(/[/\\]/g, "-")
                          .replace(/\.[a-z0-9]+$/i, "")
                      : "plugin-output-" + callID,
                  lowerCased = card.image.url
                    .split(";")[0]
                    .split(":")[1]
                    .trim()
                    .toLowerCase(),
                  extensionFromMimeType =
                    getExtensionFromMimeType(lowerCased) ||
                    lowerCased.split("/")[1];
                return {
                  id: (0, undefinedBinding3.f)(),
                  type: "tm_image_file",
                  metadata: {
                    name: `${text4}.${extensionFromMimeType}`,
                    type: lowerCased,
                    alt: card.image.alt,
                    base64: card.image.url,
                  },
                };
              }),
              { blocks, records } = await this._saveOutputAttachments({
                blocks: mapped,
                source: {
                  kind: BLOCK_SOURCE.PLUGIN_OUTPUT,
                  pluginUUID: plugin.uuid,
                  pluginTitle: plugin.title,
                  toolCallID: callID,
                },
              });
            response.cards = blocks.map((block) =>
              block.type === ATTACHMENT_REF_TYPE
                ? {
                    ...block,
                    image: {
                      alt: records.find((record) => record.id === block.id)
                        ?.metadata?.alt,
                    },
                  }
                : block,
            );
            records.length &&
              (text += [
                "",
                "Files created by this call:",
                ...records.map(formatAttachmentDescription),
              ].join("\n"));
          } catch (error2) {
            console.error("plugin output upload error", error2);
            throw new PluginOutputUploadError(
              `Unable to save plugin output for "${plugin.title}": ${error2.message}`,
            );
          }
        return this._toolMessage({
          name,
          callID,
          content: text,
          pluginUUID: plugin.uuid,
          pluginResponse: {
            ...(void 0 === text3
              ? {}
              : {
                  data: text3,
                }),
            options: null,
            type: text2,
            inputParams: tryParseJson(params),
            ...(items.length
              ? {
                  files: items,
                }
              : {}),
          },
        });
      } catch (error2) {
        if (error2 instanceof PluginAuthRequiredError) {
          this._sendEvent(
            "pluginAuthRequired",
            toPluginAuthRequiredDescriptor(error2.plugin),
          );
          return {
            type: "wait_user_input",
          };
        }
        console.error("plugin run error:", error2);
        return this._toolErrorMessage({
          name: plugin.id,
          callID,
          message: `Error: ${error2.message}`,
          pluginUUID: plugin.uuid,
        });
      }
    };
    _resolveAttachmentParamsForPlugin = async ({
      parameters,
      params,
      inlineContent = false,
      validateInlineContentLength,
    }) => {
      let items = [
        ...new Set(
          collectAttachmentParameterIDs({
            parameters,
            params,
          }),
        ),
      ];
      if (!items.length) return [];
      let items2 = (await this.getAttachmentsByIDs?.(items)) || [],
        filtered = items.filter(
          (item) => !items2.some((item2) => item2.id === item),
        );
      if (filtered.length)
        throw Error(
          `Attachment not found: ${filtered.join(", ")}. Use an attachment id from the <CHAT_ATTACHMENTS> list.`,
        );
      inlineContent &&
        validateInlineContentLength &&
        validateInlineContentLength(
          items2.reduce(
            (accumulator, item) =>
              accumulator + estimateBase64Length(item.metadata?.size || 0),
            0,
          ),
        );
      let items3 = await this._createPresignedURLsForAttachments(items2),
        items4 = await Promise.all(
          items3.map(async (item) => {
            let matches =
                "tm_text_file" === item.type && "string" == typeof item.text,
              url = item.sync?.url || item.metadata?.base64;
            if (!url && item.metadata?.localBlobID) {
              if (!this.blobStorageController)
                throw Error(
                  "Blob file found but blobStorageController is not provided.",
                );
              url = await this.blobStorageController.getBlobBase64(
                item.metadata.localBlobID,
              );
            }
            !url &&
              matches &&
              (url =
                "" === item.text
                  ? "data:text/plain;base64,"
                  : textToBase64(item.text));
            if (inlineContent) {
              if (!url) throw Error(`Unable to load attachment: ${item.id}`);
              if (!url.startsWith("data:")) {
                if (!(await isPublicUrl(url)))
                  throw Error(`Attachment URL is not allowed: ${item.id}`);
                url = await fetchResourceBlob(url, {
                  signal: this.abortController.signal,
                  redirect: "error",
                });
              }
            }
            return {
              id: item.id,
              type: item.metadata?.type || (matches ? "text/plain" : ""),
              name: item.metadata?.name || "Unknown",
              size: item.metadata?.size || 0,
              url: url,
            };
          }),
        );
      inlineContent &&
        validateInlineContentLength &&
        validateInlineContentLength(
          items4.reduce(
            (accumulator, item) => accumulator + item.url.length,
            0,
          ),
        );
      return items4;
    };
    _processAuthorizedResourcesBeforeExposing = async (value) => {
      if (!value) return value;
      let cloneValueResult = cloneValue(value),
        { userMessage, previousRunOutput } = cloneValueResult;
      if (userMessage) {
        let [value2] = await this._createPresignedURLsForMessageAttachments(
            await this._resolveAttachmentRefs([userMessage]),
          ),
          pluginInput = extractPluginInput(value2);
        pluginInput.attachments = await Promise.all(
          pluginInput.attachments.map(async (attachment) => {
            if (!attachment.localBlobID) return attachment;
            if (!this.blobStorageController)
              throw Error(
                "Blob file found but blobStorageController is not provided.",
              );
            let value3 = await this.blobStorageController.getBlobBase64(
              attachment.localBlobID,
            );
            attachment.url = value3;
            delete attachment.localBlobID;
            return attachment;
          }),
        );
        cloneValueResult.userMessage = pluginInput;
      }
      if (Array.isArray(previousRunOutput?.cards)) {
        let mapped = previousRunOutput.cards
            .filter((card) => card?.type === ATTACHMENT_REF_TYPE)
            .map((item) => item.id),
          items =
            (mapped.length && (await this.getAttachmentsByIDs?.(mapped))) || [],
          mapped2 = previousRunOutput.cards.map((card) => {
            if (card?.type === ATTACHMENT_REF_TYPE) {
              let found = items.find((item) => item.id === card.id);
              return found
                ? {
                    ...found,
                    image: card.image,
                  }
                : card;
            }
            return "image" === card.type && card.image?.blobID
              ? {
                  ...card,
                  type: "tm_image_file",
                  sync: {
                    url: card.image.url,
                    blobID: card.image.blobID,
                    at: card.image.syncedAt,
                  },
                }
              : card;
          });
        if (mapped2.some((item) => "tm_image_file" === item.type)) {
          let items2 = await this._createPresignedURLsForAttachments(mapped2);
          previousRunOutput.cards = await Promise.all(
            items2.map(async (item) => {
              if ("tm_image_file" !== item.type) return item;
              let { base64 } = await parseAttachmentWithCache(item, {
                cacheController: this.cacheController,
                blobStorageController: this.blobStorageController,
              });
              return {
                ...item,
                type: "image",
                image: {
                  ...item.image,
                  url: base64,
                },
              };
            }),
          );
        }
      }
      return cloneValueResult;
    };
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
    _createPresignedURLsForAttachments = async (items, { blobSource } = {}) => {
      if (!this.createPresignedBlobURLs || !items.length) return items;
      let filtered = items.filter(
          (item) =>
            SYNCABLE_BLOCK_TYPES.includes(item.type) &&
            item.sync?.url &&
            item.sync?.blobID,
        ),
        mapped = filtered.map((item) => item.sync.blobID);
      if (!mapped.length) return items;
      try {
        let items2 = await this.createPresignedBlobURLs({
            blobIDs: mapped,
            syncedAttachments: filtered,
            blobSource,
          }),
          map = new Map(items2.map((item) => [item.blobID, item.url]));
        return items.map((item) => {
          let value = map.get(item.sync?.blobID);
          return value
            ? {
                ...item,
                sync: {
                  ...item.sync,
                  url: value,
                },
              }
            : item;
        });
      } catch (error2) {
        console.error(
          "Attempt to create signed URLs for attachments but failed. Error:",
          error2,
        );
        captureException(error2);
        return items;
      }
    };
    _createPresignedURLsForMessageAttachments = async (items) => {
      let value;
      if (!this.createPresignedBlobURLs) return items;
      let filtered = items
          .flatMap((item) => [
            ...(Array.isArray(item.content) ? item.content : []),
            ...(Array.isArray(item.metaBlobs) ? item.metaBlobs : []),
          ])
          .filter(
            (item) =>
              SYNCABLE_BLOCK_TYPES.includes(item.type) &&
              item.sync?.url &&
              item.sync?.blobID,
          ),
        mapped = filtered.map((item) => item.sync.blobID);
      if (!mapped.length) return items;
      try {
        let items2 = await this.createPresignedBlobURLs({
          blobIDs: mapped,
          syncedAttachments: filtered,
        });
        value = new Map(items2.map((item) => [item.blobID, item.url]));
      } catch (error2) {
        console.error(
          "Attempt to create signed URLs for message attachments but failed. Error:",
          error2,
        );
        captureException(error2);
        return items;
      }
      let callback = (items2) =>
        items2.map((item) => {
          let value2 = value.get(item.sync?.blobID);
          return value2
            ? {
                ...item,
                sync: {
                  ...item.sync,
                  url: value2,
                },
              }
            : item;
        });
      return items.map((item) => {
        let callbackResult = Array.isArray(item.content)
            ? callback(item.content)
            : item.content,
          callbackResult2 = Array.isArray(item.metaBlobs)
            ? callback(item.metaBlobs)
            : item.metaBlobs;
        return {
          ...item,
          content: callbackResult,
          metaBlobs: callbackResult2,
        };
      });
    };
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
              uuid: (0, undefinedBinding3.f)(),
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
    _createPresignedURLsForAgentTrainingFiles = async (value) => {
      if (!this.createPresignedBlobURLs || !value?.trainingFiles?.length)
        return value;
      let items = [],
        items2 = [],
        items3 = [];
      if ("org" === value.blobSource) {
        let callback = (value2) =>
            SYNCABLE_BLOCK_TYPES.includes(value2.type) &&
            value2.sync?.url &&
            !value2.sync?.blobID &&
            value2.blobID,
          callback2 = (value2) => value2?.includes("/hosted/blobs/"),
          filtered = (value.trainingFiles || []).filter(callback);
        items2 = filtered
          .filter((item) => callback2(item.sync.url))
          .map((item) => ({
            ...item,
            sync: {
              url: item.sync.url,
              blobID: item.blobID,
            },
          }));
        items = filtered
          .filter((item) => !callback2(item.sync.url))
          .map((item) => ({
            ...item,
            sync: {
              url: item.sync.url,
              blobID: item.blobID,
            },
          }));
        items3 = (value.trainingFiles || []).filter((item) => !callback(item));
      } else items3 = value.trainingFiles || [];
      let [items4, items5, items6] = await Promise.all([
        this._createPresignedURLsForAttachments(items, {
          blobSource: "org-admin-user",
        }),
        this._createPresignedURLsForAttachments(items2, {
          blobSource: "org",
        }),
        this._createPresignedURLsForAttachments(items3, {
          blobSource: value.blobSource,
        }),
      ]);
      return {
        ...value,
        trainingFiles: [...items4, ...items5, ...items6],
      };
    };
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
    _extractFunctionsFromPlugin = async ({ plugin, contextVariables }) =>
      (
        await Promise.all(
          getPluginFunctions(plugin).map(async (item) => {
            if (
              "http" === item.implementationType ||
              "javascript" === item.implementationType ||
              "tm_internal" === item.implementationType ||
              !item.implementationType
            ) {
              if (!item.openaiSpec)
                throw Error(
                  `Plugin function missing openaiSpec: ${plugin.title}`,
                );
              return {
                id: item.id,
                extractedOpenaiSpecs: [item.openaiSpec],
              };
            }
            if ("mcp_http" === item.implementationType) {
              let items;
              if (!this.getMCPClientWithLock)
                throw new PluginMCPConnectionError(
                  "Remote MCP connection is not supported for this session",
                );
              try {
                items = await this.cacheController({
                  cacheKey: `plugin-tool-list-${plugin.id}-${contextVariables?.chatID}`,
                  cacheGroup: "plugin-tool-list",
                  fn: () =>
                    this.getMCPClientWithLock(
                      plugin.id,
                      async (value) => await value.getTools(),
                    ),
                  expireInSeconds: 300,
                });
              } catch (error2) {
                if (error2 instanceof AuthenticationRequiredError)
                  throw new PluginMCPConnectionError(
                    `Authentication failed for MCP connection "${plugin.title}". Check its settings or disable it, then try again.`,
                  );
                throw error2;
              }
              return {
                id: item.id,
                name: item.name,
                extractedOpenaiSpecs: items
                  .filter(
                    (item2) =>
                      !item.disabledToolNames?.length ||
                      !item.disabledToolNames.includes(item2.name),
                  )
                  .map((item2) => ({
                    name: item2.name,
                    parameters: item2.inputSchema,
                    description: item2.description,
                    annotations: item2.annotations,
                  })),
              };
            }
            if ("mcp" === item.implementationType) {
              let items,
                value = await this._getPluginMCPConnectorClient(plugin),
                value2 = await this._getPluginOAuthToken(plugin);
              try {
                items = await value.getTools({
                  serverID:
                    item.mcpDetails?.staticServerID ||
                    `${plugin.uuid}_${item.mcpDetails?.id}`,
                  serverConfig:
                    await this._getPluginFunctionMCPServerConfigWithVariables({
                      plugin,
                      pluginFunction: item,
                      contextVariables,
                      oauthToken: value2,
                    }),
                });
              } catch (error2) {
                console.error(
                  "Error getting functions from plugin:",
                  plugin.id,
                  plugin.title,
                  error2,
                );
                throw new PluginMCPConnectionError(
                  `Plugin Error: unable to connect to MCP server. Please check your MCP servers connection and try again. (${plugin.title})`,
                );
              }
              if (!items.length)
                throw new PluginMCPConnectionError(
                  `Plugin Error: MCP server returned no results, please restart the MCP server and keep it running to use MCP tools. (${plugin.title})`,
                );
              return {
                id: item.id,
                extractedOpenaiSpecs: items.map((item2) => ({
                  name: item2.name,
                  parameters: item2.inputSchema,
                  description: item2.description,
                  annotations: item2.annotations,
                })),
              };
            }
            throw Error(
              `Unsupported plugin implementation type "${plugin.implementationType}" (${plugin.title} / ${plugin.id})`,
            );
          }),
        )
      ).flat();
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
      return (0, undefinedBinding2.parseAndReplaceJSON)(
        JSON.stringify(value),
        options,
      );
    };
    _pollBackgroundMessageResult = async () => {
      if (this.backgroundRequest) {
        if ("started" !== this.backgroundRequest.status)
          return void console.warn(
            "Background request is already finished",
            this.backgroundRequest.status,
          );
        try {
          let setTimeoutResult,
            {
              modelID,
              characterID,
              inlineCharacterInfo,
              functionNamePluginMap,
            } = this.backgroundRequest,
            value = await this.getModelByID(modelID);
          if (!value) {
            console.error("Model not found", modelID);
            this._sendEvent("error", {
              code: "model_not_found",
              message: "Model not found: " + modelID,
            });
            return;
          }
          let value2 = this.getProviderWithSettingsByID(value.providerID),
            promise = new Promise((resolve, reject) => {
              setTimeoutResult = setTimeout(() => {
                reject(new BackgroundRequestTimeoutError());
                this.abortController.abort();
              }, this.backgroundRequestTimeout);
            }),
            value3 = await Promise.race([
              pollBackgroundMessage({
                modelInfo: value,
                providerInfo: value2,
                requestID: this.backgroundRequest.id,
                signal: this.abortController.signal,
                pollProgressCallback: () => {
                  this._sendEvent("backgroundPolled");
                },
              }),
              promise,
            ]).finally(() => clearTimeout(setTimeoutResult));
          if (!value3) return void this._sendEvent("aborted");
          if (value3.error)
            return void this._sendEvent("error", {
              code: "model_provider_error",
              message: value3.error,
            });
          await this._processMessageResult(value3, {
            modelInfo: value,
            characterID,
            inlineCharacterInfo,
            functionNamePluginMap,
          });
          this.backgroundRequest.status = "completed";
          this._sendEvent("backgroundModeStateChanged");
          this._sendEvent("finished", {
            reason: "success",
          });
        } catch (error2) {
          if (error2 instanceof PollAbortedError) {
            console.debug("Background poll aborted", this.id);
            this.backgroundRequest.status = "aborted";
            this._sendEvent("backgroundModeStateChanged");
            this._sendEvent("aborted");
            return;
          }
          if (error2 instanceof BackgroundRequestTimeoutError)
            return void this._sendEvent("background_poll_timeout");
          this._sendEvent("error", {
            code: "internal",
            message:
              "Internal error. Please try again or contact support. Technical details: " +
              error2?.message,
          });
          captureException(
            Error("ModelResponseGeneratorError: " + error2.message, {
              cause: error2,
            }),
          );
        } finally {
          this._close();
        }
      }
    };
    _processMessageResult = async (
      value,
      { inlineCharacterInfo, functionNamePluginMap, modelInfo, characterID },
    ) => {
      let response = value.response,
        usage = response.usage,
        finish = response.finish;
      this._sendEvent("tokenUsed", {
        model: modelInfo.id,
        characterID,
        usage,
        type: "message",
        recordedAt: new Date(),
      });
      let result = {
        ...value.response,
        model: modelInfo?.id,
        provider: modelInfo?.providerID || undefinedBinding10.T.id,
        inlineCharacterInfo,
        createdAt: new Date(),
        uuid: (0, undefinedBinding3.f)(),
        ...(value.response.tool_calls
          ? {
              tool_calls: (value.response.tool_calls || []).map((item) => ({
                ...item,
                pluginUUID:
                  functionNamePluginMap[item.function?.name]?.pluginUUID,
                pluginFunctionID:
                  functionNamePluginMap[item.function?.name]?.pluginFunctionID,
                annotations:
                  functionNamePluginMap[item.function?.name]?.annotations,
              })),
            }
          : {}),
      };
      if (!result.tmMetadata?.incomplete || !result.tool_calls) {
        result.content = (
          await this._saveOutputAttachments({
            blocks: result.content,
            source: {
              kind: BLOCK_SOURCE.ASSISTANT_OUTPUT,
              model: result.model,
            },
          })
        ).blocks;
        result.metaBlobs = (
          await this._saveOutputAttachments({
            blocks: result.metaBlobs,
            source: {
              kind: BLOCK_SOURCE.INTERNAL,
            },
          })
        ).blocks;
        this._sendEvent("messagesAdded", [result]);
        ["max_tokens", "length", "model_context_window_exceeded"].includes(
          finish,
        ) && this._sendEvent("maxTokensReached");
        return result;
      }
    };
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
    _processToolContentBlocks = async ({
      content,
      callID,
      pluginItem,
      source,
    }) => {
      let blocks,
        records,
        callback = (value, text) => {
          if (text)
            try {
              return decodeURIComponent(text);
            } catch {
              return text;
            }
          let extensionFromMimeType = getExtensionFromMimeType(value) || "bin";
          return `mcp-output-${callID}.${extensionFromMimeType}`;
        },
        mapped = content.map((item) => {
          if ("text" === item.type)
            return {
              type: "text",
              text: item.text,
            };
          if ("image" === item.type && item.data) {
            let lowerCased = item.mimeType?.split(";")[0].trim().toLowerCase();
            return handleNameType2({
              name: callback(lowerCased),
              type: lowerCased,
              base64: `data:${lowerCased};base64,${item.data}`,
            });
          }
          if ("audio" === item.type && item.data)
            return handleNameType({
              name: callback(item.mimeType),
              type: item.mimeType,
              base64: `data:${item.mimeType};base64,${item.data}`,
              fileFormat: getFileFormatFromMimeType(item.mimeType),
            });
          if ("resource" === item.type && item.resource) {
            let { uri, mimeType, text, blob } = item.resource;
            if ("string" == typeof text) {
              let value = mimeType || "text/plain";
              return handleNameType({
                name: callback(value, uri?.split("/").pop()),
                type: value,
                size: new TextEncoder().encode(text).length,
                base64: text
                  ? textToBase64(text, value)
                  : `data:${value};base64,`,
                fileFormat: DOCUMENT_FILE_FORMAT.TEXT,
                totalLines: splitLines(text).length,
              });
            }
            if ("string" == typeof blob) {
              let lowerCased = mimeType?.split(";")[0].trim().toLowerCase();
              return [
                "image/png",
                "image/jpeg",
                "image/gif",
                "image/webp",
                "image/svg+xml",
              ].includes(lowerCased)
                ? handleNameType2({
                    name: callback(lowerCased, uri?.split("/").pop()),
                    type: lowerCased,
                    base64: `data:${lowerCased};base64,${blob}`,
                  })
                : handleNameType({
                    name: callback(mimeType, uri?.split("/").pop()),
                    type: mimeType,
                    base64: `data:${mimeType || "application/octet-stream"};base64,${blob}`,
                    fileFormat: getFileFormatFromMimeType(mimeType),
                  });
            }
          }
          return {
            type: "text",
            text: `[Unsupported content type: ${item.type}]`,
          };
        });
      if (!mapped.some((item) => ATTACHMENT_FILE_TYPES.includes(item.type)))
        return mapped;
      try {
        ({ blocks, records } = await this._saveOutputAttachments({
          blocks: mapped,
          source,
        }));
      } catch (error2) {
        console.error("Tool output upload error", error2);
        throw new PluginOutputUploadError(
          `Unable to save tool output for "${pluginItem.title}": ${error2.message}`,
        );
      }
      return blocks.flatMap((block) => {
        let matches =
          block.type === ATTACHMENT_REF_TYPE &&
          records.find((record) => record.id === block.id);
        return matches
          ? [
              block,
              {
                type: "text",
                text: formatAttachmentDescription(matches),
              },
            ]
          : [block];
      });
    };
    _checkTokenUsageLimit = async ({ modelID, characterID }) => {
      this.checkTokenUsageLimit &&
        (await this.checkTokenUsageLimit({
          modelID,
          characterID,
        }));
    };
    _checkAndSummarizeContextIfNeeded = async ({
      messages,
      modelInfo,
      providerInfo,
      characterID,
      contextSummarySettings,
    }) => {
      let value,
        message = messages[messages.length - 1];
      if (!message)
        return {
          result: "no_action_needed",
        };
      let value2 = messages.findLastIndex(
          (message2) => message2.usage?.total_tokens,
        ),
        message3 = messages[value2];
      if (
        !message3 ||
        message3.usage.total_tokens / modelInfo.contextLength <
          CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD ||
        "tm_context_summary" === message.type ||
        messages
          .filter((message2) => "system" === message2.role)
          .map((item) => getMessageText(item.content).length)
          .reduce((accumulator, item) => accumulator + item, 0) >
          messages
            .filter((message2) => "system" !== message2.role)
            .map((item) => getMessageText(item.content).length)
            .reduce((accumulator, item) => accumulator + item, 0)
      )
        return {
          result: "no_action_needed",
        };
      let {
          messages: messages2,
          summarizedMessagesCount,
          endingMessageUUID,
        } = handleMessagesPercentageToCompress({
          messages,
        }),
        _ = [
          ...messages2,
          {
            role: "user",
            content:
              contextSummarySettings?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT,
          },
        ];
      try {
        await this._checkTokenUsageLimit({
          modelID: modelInfo.id,
          characterID,
        });
        value = await readOVERRIDEHOSTEDCOMPLETIONENDPOINT({
          model: modelInfo.modelID,
          modelInfo,
          providerInfo,
          messages: _,
          customLLMDependencies: this.customLLMDependencies,
          options: {
            stream: false,
            contextLengthOverride: modelInfo.contextLength,
            signal: this.abortController.signal,
            cacheController: this.cacheController,
            runInBackground: false,
            blobStorageController: this.blobStorageController,
          },
        });
      } catch (error2) {
        if ("AbortError" === error2.name)
          return {
            result: "aborted",
          };
        throw error2;
      }
      if (!value)
        return {
          result: "aborted",
        };
      if (value.error || value.code)
        return {
          result: "error",
          error: value.error,
          code: value.code,
          providerStatus: value.status,
        };
      let joined = [
        "<CONVERSATION_SUMMARY>",
        getMessageText(value.response.content)?.replace(
          /<\/?CONVERSATION_SUMMARY>/g,
          "",
        ),
        "</CONVERSATION_SUMMARY>",
      ].join("\n");
      return {
        result: "context_summary_added",
        summaryMessage: {
          uuid: (0, undefinedBinding3.f)(),
          type: "tm_context_summary",
          contextSummary: {
            content: joined,
            contextCutOffAtUUID: endingMessageUUID,
            summarizedMessagesCount,
          },
          usage: value.response?.usage,
          createdAt: new Date(),
        },
      };
    };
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
