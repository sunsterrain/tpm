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
      id: o,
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
      this.id = o;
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
      this.getAttachmentsByIDs = async (o) => {
        let s = (await this.getChatAttachmentRegistry?.()) || {};
        return o.map((o) => this._savedAttachments[o] || s[o]).filter(Boolean);
      };
      this.pluginExecutionTimeout = pluginExecutionTimeout;
      this.backgroundRequestTimeout = backgroundRequestTimeout;
      this.backgroundRequest = null;
      this.getPluginByUUID = async (o) =>
        o === SEARCH_KB_PLUGIN.uuid
          ? SEARCH_KB_PLUGIN
          : o === READ_KB_DOCUMENT_PLUGIN.uuid
            ? READ_KB_DOCUMENT_PLUGIN
            : o === ATTACHMENTS_PLUGIN.uuid
              ? ATTACHMENTS_PLUGIN
              : o === MEMORY_PLUGIN_UUID
                ? this._memoryRuntimePlugin
                : await getPluginByUUID(o);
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
      this.dynamicContextManager.onEndpointsChange((o) => {
        this._sendEvent("dynamicContextEndpointsUpdated", o);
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
        let E = await this.getModelByID(
          model || (await this.getDefaultSystemModel?.()),
        );
        if (!E) {
          console.error("Model not found", model);
          this._sendEvent("error", {
            code: "model_not_found",
            message: "Model not found: " + model,
          });
          return;
        }
        let A = !!E.isOrgRemoteModel,
          k = agentID ? await this.getAgentByID(agentID) : null;
        this._rehydrateActivatedSkillsFromHistory(historyMessages);
        if (agentID && !k)
          return void this._sendEvent("error", {
            code: "agent_not_found",
            message: `Agent requested but not found (${agentID}). This could be because of the agent has been deleted by your admin or your data hasn't been synced to the server yet. Please try to manually sync all of your data and try again or contact support. You can also remove the AI agent from the chat to continue sending messages.`,
          });
        let I = (await this.getPrefillMessages?.()) || [],
          C = await this.getPostMessageReminder?.();
        this.remainingQueuedMessages = [...(queuedMessages || [])];
        this.remainingQueuedMessages.length &&
          this._sendEvent(
            "queuedMessagesChanged",
            this.remainingQueuedMessages,
          );
        let T = await Promise.all(
            pluginUUIDs.map(async (o) => await this.getPluginByUUID(o)),
          ),
          P = T.filter((o) => o?.disabled);
        if (P.length)
          return void this._sendEvent("error", {
            code: "plugin_disabled",
            message:
              "Some plugins are disabled by your admin and cannot be used. Please reload the page and try again. Affected plugins: " +
              P.map((o) => o.title).join(","),
          });
        if (T.some((o) => !o)) {
          let o = pluginUUIDs.filter(
            (o) => !T.filter(Boolean).find((s) => s.uuid === o),
          );
          this._sendEvent("error", {
            code: "plugin_not_found",
            message: `Some plugins are enabled but could not be found (${o.join(",")}). This could be because of your data hasn't been synced to the server yet. Please try to manually sync all of your data and try again.`,
          });
          return;
        }
        let D = {},
          O = [],
          R = 0;
        for (;;) {
          let o, s;
          if (R++ >= MAX_EXECUTION_COUNT) {
            console.error("Max execution count reached");
            this.abortController.abort();
            this._sendEvent("error", {
              code: "max_execution_reached",
              message:
                "This generation has reached the maximum execution count and has been stopped to avoid potential infinity loop. Click continue if you want to resume the generation.",
            });
            return;
          }
          let l = [...historyMessages, ...O],
            { message, text } = getLastHumanMessage(l),
            M = message?.inlineCharacterInfo,
            { effectiveAgent, effectiveModelInfo } =
              await resolveEffectiveAgentAndModel({
                agent: k,
                modelInfo: E,
                lastUserMessage: message,
                getAgentByID: this.getAgentByID,
                getModelByID: this.getModelByID,
              }),
            $ = effectiveAgent?.id || null,
            B = this.getProviderWithSettingsByID(effectiveModelInfo.providerID);
          if (!!effectiveModelInfo.isOrgRemoteModel !== A)
            throw Error(
              "Model source mismatch. Client-side models and server-side models cannot be mixed in the same conversation.",
            );
          let L = effectiveAgent
              ? getTrainingDataQuery(effectiveAgent).shouldQueryTrainingData
              : !knowledgeBaseOnlyForAgents,
            j = enableKnowledgeBase && L;
          if (
            j &&
            (!this.getKnowledgeBaseIndex || !this.getKnowledgeBaseQueryResult)
          )
            throw Error(
              "Knowledge base is enabled but not provided with the required functions.",
            );
          let F = effectiveModelInfo.pluginSupported
              ? effectiveAgent?.isEnforceAssignedPlugins
                ? await Promise.all(
                    Object.values(effectiveAgent.assignedPlugins)
                      .filter(Boolean)
                      .map(async (o) =>
                        o.uuid
                          ? await this.getPluginByUUID(o.uuid)
                          : await this.getPluginByFunctionName(o.id),
                      ),
                  )
                : T
              : [],
            H = F.filter(Boolean).filter(undefinedBinding8.Z);
          if (H.length > undefinedBinding8.E)
            return void this._sendEvent("error", {
              code: "skills_limit_exceeded",
              message: `Too many skills enabled in this chat (${H.length}/${undefinedBinding8.E}). Please disable some skills in the Plugins panel before sending another message.`,
            });
          this._advertisedSkillsByName = new Map(
            H.map((o) => [o.skill?.name, o]),
          );
          let q =
              effectiveModelInfo.pluginSupported &&
              memorySettings &&
              this.getMemoriesByEntity
                ? getMemoryScopes({
                    memorySettings,
                    character: effectiveAgent,
                    project,
                  })
                : [],
            J = this._memoryScopes.find(({ scope }) => "agent" === scope),
            G = q.find(({ scope }) => "agent" === scope);
          J?.entityID !== G?.entityID && (this._memoryStore = null);
          this._memoryScopes = q;
          this._memoryAllowedScopes = (0,
          MemoryCommandRuntimeSection3Binding.i)(this._memoryScopes);
          this._memoryAgentID = effectiveAgent?.id || null;
          let W = this._memoryScopes.length
            ? createMemoryPlugin({
                allowedScopes: this._memoryAllowedScopes,
              })
            : null;
          this._memoryRuntimePlugin = W;
          let z = Object.values({
              ...(await this.getChatAttachmentRegistry?.()),
              ...this._savedAttachments,
            }).filter((o) => o.source?.kind !== BLOCK_SOURCE.INTERNAL),
            K = F.some((o) => o?.uuid === ToolboxSection6Binding.f.uuid),
            V = [SEARCH_KB_PLUGIN.uuid, READ_KB_DOCUMENT_PLUGIN.uuid],
            Y = effectiveModelInfo.pluginSupported
              ? [
                  ...F.filter((o) => !V.includes(o?.uuid)),
                  ...(j ? [SEARCH_KB_PLUGIN, READ_KB_DOCUMENT_PLUGIN] : []),
                  ...(K && z.length > 0 ? [ATTACHMENTS_PLUGIN] : []),
                  ...(H.length > 0 ? [(0, undefinedBinding8.v)(H)] : []),
                  ...(W ? [W] : []),
                ].filter(Boolean)
              : [],
            X = (
              await Promise.all(
                Y.filter(
                  (o) =>
                    "PLUGIN_TYPE_PROVIDER_TOOL" === o.pluginType &&
                    effectiveModelInfo?.providerTools?.includes(
                      o.providerToolID,
                    ),
                ).map(async (o) =>
                  !this.checkPluginUsageLimit ||
                  (await this.checkPluginUsageLimit(o.uuid))
                    ? o
                    : null,
                ),
              )
            )
              .filter(Boolean)
              .map((o) => o.providerToolID),
            Q = (
              await Promise.all(
                Y.map(async (o) => ({
                  uuid: o.uuid,
                  extractedPluginFunctions:
                    await this._extractFunctionsFromPlugin({
                      plugin: o,
                      contextVariables,
                    }),
                })),
              )
            ).map((o) => ({
              ...o,
              extractedPluginFunctions: o.extractedPluginFunctions.map((o) => ({
                ...o,
                extractedOpenaiSpecs: o.extractedOpenaiSpecs.map((o) => {
                  let s = o.name.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128);
                  return s !== o.name
                    ? (D[s] || (D[s] = o.name),
                      {
                        ...o,
                        name: s,
                      })
                    : o;
                }),
              })),
            })),
            Z = Q.map((o) =>
              o.extractedPluginFunctions
                .map((o) => o.extractedOpenaiSpecs)
                .flat(),
            )
              .flat()
              .filter(Boolean)
              .map((o) => {
                (o.parameters &&
                  ("object" !== o.parameters.type ||
                    o.parameters.properties)) ||
                  (o.parameters = {
                    ...o.parameters,
                    type: "object",
                    properties: {},
                  });
                return {
                  ...o,
                  parameters: annotateAttachmentParameters(o.parameters),
                };
              })
              .filter(
                (o, s, l) =>
                  l.findIndex((s) => s.name === o.name) === s ||
                  (console.warn(
                    `Duplicate function name detected: ${o.name}. Ignoring duplicate.`,
                  ),
                  false),
              ),
            ee = {};
          for (let o of Q)
            for (let s of o.extractedPluginFunctions)
              for (let l of s.extractedOpenaiSpecs)
                ee[l.name] ||
                  (ee[l.name] = {
                    pluginUUID: o.uuid,
                    pluginFunctionID: s.id,
                    annotations: l.annotations,
                    ...(D[l.name]
                      ? {
                          originalFuncName: D[l.name],
                        }
                      : {}),
                  });
          for (let [o, s] of Object.entries(D)) ee[s] || (ee[s] = ee[o]);
          let et = Q.some((o) =>
              o.extractedPluginFunctions.some((o) =>
                o.extractedOpenaiSpecs.some(
                  (o) => getAttachmentParameterNames(o.parameters).length > 0,
                ),
              ),
            ),
            er = K || et,
            en = [
              ...(effectiveAgent?.trainingExamples?.length
                ? effectiveAgent.trainingExamples
                    .map((o) => [
                      {
                        role: "user",
                        content: o.userText,
                        type: "training-message",
                      },
                      {
                        role: "assistant",
                        type: "training-message",
                        content: o.assistantText,
                      },
                    ])
                    .flat()
                : []),
            ],
            ea =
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
            ei = await SystemInstructionBuilderView(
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
                plugins: Y,
                enableKnowledgeBase: j,
                dynamicContextManager: this.dynamicContextManager,
                getKnowledgeBaseIndex: this.getKnowledgeBaseIndex,
                getKnowledgeBaseQueryResult: this.getKnowledgeBaseQueryResult,
                memoryStore: this._memoryScopes.length
                  ? await this._getMemoryStore()
                  : null,
                memoryScopes: this._memoryScopes,
                chatAttachments: er ? z : [],
                cacheController: this.cacheController,
                blobStorageController: this.blobStorageController,
                getPluginSettingValuesByUUID: this.getPluginSettingValuesByUUID,
                timezoneOffset,
                enableEnhancedRendering,
              },
            ),
            eo =
              effectiveModelInfo.promptCachingSupported &&
              ea.promptCachingEnabled,
            es = await this._convertMultiResponseMessages(l, {
              modelID: E.id,
            }),
            el = pipeAsync([
              this._subtituteTextFromMessages,
              this._resolveAttachmentRefs,
              this._resolveSkillResources,
              this._filterOutEmptySystemMessage,
              this._createPresignedURLsForMessageAttachments,
              (o) =>
                o.filter(
                  (o) => !o.contextClearedAt || "training-message" === o.type,
                ),
              this._cutOffContextSummaries,
            ]),
            eu = await el([
              ei,
              ...I,
              ...en,
              ...this._appendOutputInstructions({
                messages: es,
                generationParams,
                postMessageReminder: C,
              }),
            ]),
            ec = eu[eu.length - 1];
          if (getToolCallsFromMessage(ec).length) {
            if (
              pluginDeadlineAt &&
              Date.now() >= new Date(pluginDeadlineAt).getTime()
            )
              return void this._sendEvent("continuationRequired", {
                lastMessage: l.at(-1),
              });
            let o = await this._checkAndExecuteTools({
              message: ec,
              plugins: Y,
              agent: effectiveAgent,
              contextVariables,
              functionNamePluginMap: ee,
              resources: {
                activeMessages: es,
                lastUserMessage: message,
                modelInfo: effectiveModelInfo,
              },
            });
            if ("executed" === o.state) {
              this._sendEvent("messagesAdded", o.messages);
              O = [...O, ...o.messages];
              continue;
            }
            if ("wait_user_input" === o.state || "cancelled" === o.state) break;
            throw Error("Unknown tool execution state");
          }
          let ed = await this.getContextSummarySettings?.();
          if (ed?.enabled ?? true) {
            let o = await this._checkAndSummarizeContextIfNeeded({
              messages: eu,
              modelInfo: effectiveModelInfo,
              providerInfo: B,
              characterID: $,
              contextSummarySettings: ed,
            });
            if (o?.result === "context_summary_added") {
              this._sendEvent("messagesAdded", [o.summaryMessage]);
              this._sendEvent("tokenUsed", {
                model: effectiveModelInfo.id,
                characterID: $,
                usage: o.summaryMessage?.usage,
                type: "context_summary",
                recordedAt: new Date(),
              });
              O = [...O, o.summaryMessage];
              continue;
            }
            if (o?.result === "aborted") {
              this._sendEvent("aborted");
              break;
            }
            if (o?.result === "error") {
              let error2 = o.error,
                l = o.code || error2?.code,
                u =
                  "string" == typeof error2
                    ? error2
                    : error2?.error || error2?.message;
              "client_fetch_error" === l &&
                this._sendEvent("clientFetchFailed", {
                  modelID: effectiveModelInfo.id,
                });
              console.error(
                "summarization error",
                JSON.stringify({
                  code: l,
                  providerStatus: o.providerStatus,
                }),
              );
              this._sendEvent("error", {
                code: l || "model_provider_error",
                message:
                  u ||
                  "Could not summarize the conversation to fit the context window. Please try again.",
                providerStatus: o.providerStatus,
              });
              break;
            }
          }
          let ep = GeminiRequestAdapter();
          try {
            await this._checkTokenUsageLimit({
              modelID: effectiveModelInfo.id,
              characterID: $,
            });
            o = await readOVERRIDEHOSTEDCOMPLETIONENDPOINT({
              model: effectiveModelInfo.modelID,
              modelInfo: effectiveModelInfo,
              providerInfo: B,
              messages: eu,
              customLLMDependencies: this.customLLMDependencies,
              options: {
                ...ea,
                stream: generationParams.streaming,
                contextLengthOverride: effectiveModelInfo.contextLength,
                onStreamTextChunk: (o) => {
                  let s = ep.trackStream(o),
                    l = {
                      ...o,
                      ...(s
                        ? {
                            providerToolTiming: s,
                          }
                        : {}),
                      model: effectiveModelInfo.id,
                      inlineCharacterInfo: M,
                    };
                  this._sendEvent("streamTextChunk", l);
                },
                signal: this.abortController.signal,
                functions: Z,
                providerTools: X,
                promptCachingEnabled: eo,
                onContextSkipped: (o) => {
                  this._sendEvent("contextSkipped", o);
                },
                onAborted: () => {
                  this._sendEvent("aborted");
                },
                onStreamError: (o) => {
                  this._sendEvent("streamError", o);
                },
                thinkingOptions,
                onRequestPrepared: this.onRequestPrepared,
                cacheController: this.cacheController,
                runInBackground,
                blobStorageController: this.blobStorageController,
              },
            });
            if (o?.response) {
              let s = ep.finish();
              o = {
                ...o,
                response: {
                  ...o.response,
                  ...(s
                    ? {
                        providerToolTiming: s,
                      }
                    : {}),
                },
              };
            }
          } catch (error2) {
            if ("AbortError" === error2.name) break;
            throw error2;
          }
          if (!o) {
            this._sendEvent("streamTextChunk", null);
            this._sendEvent("aborted");
            return;
          }
          if (o.error) {
            this._sendEvent("streamTextChunk", null);
            "client_fetch_error" === o.code &&
              this._sendEvent("clientFetchFailed", {
                modelID: effectiveModelInfo.id,
              });
            this._sendEvent("error", {
              code: o.code || "model_provider_error",
              message: o.error,
              providerStatus: o.status,
            });
            return;
          }
          if (o.backgroundRequestID) {
            this._sendEvent("streamTextChunk", null);
            this.stateful = true;
            this.backgroundRequest = {
              id: o.backgroundRequestID,
              modelID: effectiveModelInfo.id,
              characterID: $,
              status: "started",
              inlineCharacterInfo: M,
              functionNamePluginMap: ee,
            };
            this._sendEvent("backgroundModeStateChanged");
            await this._pollBackgroundMessageResult();
            return;
          }
          try {
            s = await this._processMessageResult(o, {
              modelInfo: effectiveModelInfo,
              characterID: $,
              inlineCharacterInfo: M,
              functionNamePluginMap: ee,
            });
          } finally {
            this._sendEvent("streamTextChunk", null);
          }
          O = [...O, s];
          effectiveAgent?.isEnforceSpeechSettings &&
            effectiveAgent.speechSettings?.autoSpeech &&
            this._sendEvent("playAudioRequested", {
              messageUUID: s.uuid,
            });
          if (!getToolCallsFromMessage(s).length) {
            if (this.remainingQueuedMessages.length) {
              let o = {
                  ...this.remainingQueuedMessages.shift(),
                  uuid: (0, undefinedBinding3.f)(),
                  createdAt: new Date(),
                },
                s = getMessageText(o.content),
                l = s.match(/@\[([^\]]+)\]/)?.[1],
                u = l && (await this.getAgentByName(l));
              u &&
                (o.inlineCharacterInfo = {
                  id: u.id,
                  title: u.title,
                });
              this._sendEvent(
                "queuedMessagesChanged",
                this.remainingQueuedMessages,
              );
              this._sendEvent("messagesAdded", [o]);
              O = [...O, o];
              queueDelaySeconds > 0 &&
                (await new Promise((o) =>
                  setTimeout(o, 1e3 * Math.min(queueDelaySeconds, 120)),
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
    getFirstResponseMessage = async (o) =>
      new Promise((s, l) => {
        let u = () => {
            this.off(INTERNAL_MESSAGES_ADDED, c);
            this.off("error", d);
          },
          c = (o) => {
            u();
            this.stop();
            s(o[0]);
          },
          d = (o) => {
            u();
            l(o);
          };
        this.on(INTERNAL_MESSAGES_ADDED, c);
        this.on("error", d);
        this.run(o);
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
    addToQueue = (o) => {
      this.remainingQueuedMessages.push(o);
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
      let h,
        g = getToolCallsFromMessage(message);
      class f extends Error {}
      let y = new Promise((o, s) => {
          h = setInterval(() => {
            if (this.abortController.signal.aborted) {
              s(new f());
              clearInterval(h);
            }
          }, 200);
        }),
        _ = new Promise((o, s) =>
          setTimeout(
            () =>
              s(
                new PluginTimeoutError(
                  `The plugins you are using are taking too long to respond (maximum ${Math.round(this.pluginExecutionTimeout / 1e3)} seconds). Please try again or contact support if the issue persists.`,
                ),
              ),
            this.pluginExecutionTimeout,
          ),
        );
      try {
        let o = await Promise.race([
          y,
          _,
          Promise.all(
            g.map(async (o) => {
              if (modelInfo && !modelInfo.pluginSupported)
                throw new UnsupportedPluginModelError(
                  "Plugins aren't supported for the current model. Select a compatible model to enable this feature.",
                );
              let h = o.function.arguments,
                g =
                  functionNamePluginMap[o.function.name]?.originalFuncName ||
                  o.function.name,
                f = functionNamePluginMap[g]?.pluginUUID,
                y = async () => {
                  let y = f && plugins.find((o) => o.uuid === f);
                  if (!y) throw Error(`Handler for function ${g} not found.`);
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
                        ToolboxSection6Binding.f.pluginFunctions.map((o) => [
                          o.openaiSpec.name,
                          this._toolboxHandler,
                        ]),
                      ),
                      [undefinedBinding8.n]: {
                        [undefinedBinding8.S]: this._loadSkillHandler,
                        [undefinedBinding8.t]: this._readSkillResourceHandler,
                      },
                      [MEMORY_PLUGIN_UUID]: {
                        [MEMORY_COMMAND_FUNCTION_ID]: this._memoryCmdHandler,
                      },
                    },
                    b = _[y.uuid]?.[g] || this._pluginHandler;
                  if (
                    this.checkPluginUsageLimit &&
                    !(await this.checkPluginUsageLimit(f))
                  )
                    return this._toolErrorMessage({
                      name: o.function.name,
                      callID: o.id,
                      message: `Error: Plugin "${y.title || y.id}" has reached its usage limit. Please try again later.`,
                      pluginUUID: y.uuid,
                    });
                  let w = getPluginFunctions(y),
                    S = w.map((o) => o.openaiSpec?.name).filter(Boolean),
                    x = activeMessages.findLast(
                      (o) =>
                        "tool" === o.role &&
                        o.pluginResponse &&
                        !["respond_to_ai", "hidden"].includes(
                          o.pluginResponse.type || o.format,
                        ) &&
                        ((y.uuid && y.uuid === o.pluginUUID) ||
                          (!o.pluginUUID && [y.id, ...S].includes(o.name))),
                    ),
                    v = w.find(
                      (o) => o.id === functionNamePluginMap[g].pluginFunctionID,
                    );
                  return await b({
                    callID: o.id,
                    plugin: y,
                    targetPluginFunction: v,
                    name: g,
                    params: h,
                    contextVariables,
                    agent,
                    modelInfo,
                    resources: {
                      lastUserMessage,
                      previousRunOutput: ChatUtilities_o_(x),
                    },
                  });
                },
                _ = Date.now(),
                b = await y(),
                w = Date.now();
              return ((b && "object" == typeof b) ||
                (console.error(
                  `Plugin (${o.function.name}) response is not valid:`,
                  typeof b,
                ),
                (b = this._toolErrorMessage({
                  name: o.function.name,
                  callID: o.id,
                  message: "Error: Plugin response is not valid",
                  pluginUUID: f,
                }))),
              "tool-response" === b.type)
                ? {
                    ...b,
                    toolExecution: {
                      startedAt: _,
                      finishedAt: w,
                    },
                  }
                : b;
            }),
          ),
        ]);
        clearInterval(h);
        if (o.some((o) => o?.type === "wait_user_input"))
          return {
            state: "wait_user_input",
          };
        return {
          state: "executed",
          messages: o.filter(Boolean),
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
      let u = (s) =>
        this._toolErrorMessage({
          name: SEARCH_KB_PLUGIN.id,
          callID,
          message:
            s ||
            "Unable to search for training data. Please try again or contact support.",
        });
      try {
        let query = JSON.parse(params).query,
          { tags } = getTrainingDataQuery(agent),
          d = await this.getKnowledgeBaseQueryResult({
            query,
            tags,
          });
        return this._toolMessage({
          name: SEARCH_KB_PLUGIN_ID,
          callID,
          content: d,
          pluginResponse: handleQueryData({
            query,
            data: d,
          }),
        });
      } catch (error2) {
        console.error("knowledge base error", error2);
        return u();
      }
    };
    _knowledgeBaseChunksContentHandler = async ({ callID, params }) => {
      let l = (s) =>
        this._toolErrorMessage({
          name: READ_KB_DOCUMENT_PLUGIN.id,
          callID,
          message:
            s ||
            "Unable to get chunks content from the knowledge base. Please try again or contact support.",
        });
      try {
        let l = JSON.parse(params),
          { documentID, chunkIndex, chunkCount } = l,
          p = await this.getKnowledgeBaseChunksContent({
            documentID,
            chunkIndex,
            chunkCount,
          });
        return this._toolMessage({
          name: READ_KB_DOCUMENT_PLUGIN.id,
          callID,
          content: p,
          pluginResponse: {
            options: null,
            type: "respond_to_ai",
            inputParams: l,
          },
        });
      } catch (error2) {
        console.error("knowledge base chunk content error", error2);
        return l();
      }
    };
    _attachmentCmdHandler = async ({ callID, params, modelInfo }) => {
      let u = "string" == typeof params ? tryParseJson(params) : params;
      try {
        let s = await handleParamsGetAttachmentsByIDs({
          params: u,
          getAttachmentsByIDs: async (o) =>
            await this._createPresignedURLsForAttachments(
              await this.getAttachmentsByIDs(o),
            ),
          modelInfo,
          cacheController: this.cacheController,
          blobStorageController: this.blobStorageController,
        });
        return this._toolMessage({
          name: ATTACHMENTS_PLUGIN.id,
          callID,
          content: s,
          pluginUUID: ATTACHMENTS_PLUGIN.uuid,
          pluginResponse: {
            type: "respond_to_ai",
            inputParams: u,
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
      let c, d, p;
      try {
        c = "string" == typeof params ? JSON.parse(params) : params;
        if ("string" != typeof c?.code || !c.code.trim())
          throw Error("Toolbox requires a non-empty code string.");
        if (
          void 0 !== c.session_id &&
          ("string" != typeof c.session_id || !c.session_id)
        )
          throw Error("session_id must be a non-empty string.");
        if (!this.pluginRunner?.runPlugin)
          throw Error("Toolbox is unavailable in this environment.");
        if (
          void 0 !== c.attachmentIDs &&
          (!Array.isArray(c.attachmentIDs) ||
            c.attachmentIDs.some((o) => "string" != typeof o || !o))
        )
          throw Error("attachmentIDs must be an array of attachment IDs.");
        let m = await this.getPluginSettingValuesByUUID?.(
            ToolboxSection6Binding.f.uuid,
          ),
          { libraries } = (d = await handleFunctionNameParams({
            functionName: targetPluginFunction.openaiSpec.name,
            params: c,
          })),
          g = estimateExecutionPayloadLength(d),
          f = getMaxInlinePayloadLength({
            runsOnServer: false,
          }),
          y = await this._resolveAttachmentParamsForPlugin({
            parameters: targetPluginFunction.openaiSpec.parameters,
            params: c,
            inlineContent: true,
            validateInlineContentLength: (o) =>
              assertInlineContentFits({
                attachmentsLength: o,
                executionLength: g,
                maxRequestLength: f,
              }),
          }),
          _ = await this.pluginRunner.runPlugin({
            id: callID,
            name: targetPluginFunction.openaiSpec.name,
            code: d.code,
            params: JSON.stringify(d.params),
            userSettings: {},
            libraries,
            authorizedResources: {
              attachments: y,
              libraryCode: libraries.map(({ code }) => code).join("\n;\n"),
              libraryEntries: libraries.map(({ name, hash, code }) => ({
                name,
                hash,
                length: code.length,
              })),
            },
            session: {
              id: c.session_id,
              runtime: d.language,
            },
            networkAccess: m?.networkAccess === "Enabled",
            timeout: this.pluginExecutionTimeout,
          });
        p = describeToolboxSession({
          session: _?.session,
          response: _?.response,
          language: d.language,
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
        let b = await this._processToolContentBlocks({
          content: Toolbox_W(_.response.content),
          callID,
          pluginItem: ToolboxSection6Binding.f,
          source: {
            kind: BLOCK_SOURCE.ASSISTANT_OUTPUT,
            model: modelInfo?.id,
          },
        });
        p &&
          b.push({
            type: "text",
            text: wrapToolboxSession(p),
          });
        let w = [];
        return this._toolMessage({
          name: targetPluginFunction.openaiSpec.name,
          callID,
          content: b,
          pluginUUID: ToolboxSection6Binding.f.uuid,
          pluginResponse: {
            type: "respond_to_ai",
            inputParams: c,
            ...(w.length
              ? {
                  files: w,
                }
              : {}),
          },
        });
      } catch (error2) {
        let s = await ErrorCodeView({
          error: error2,
          code: c?.code,
          language: d?.language,
        });
        p &&
          (s += `

${wrapToolboxSession(p)}`);
        return this._toolErrorMessage({
          name: targetPluginFunction.openaiSpec.name,
          callID,
          message: s,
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
        let l = runMemoryCommand({
          store: await this._getMemoryStore(),
          params,
          scopes: this._memoryScopes,
          sourceChatID: this._memoryChatID,
          agentID: this._memoryAgentID,
          projectID: this._memoryProjectID,
          allowedScopes: this._memoryAllowedScopes,
        });
        if (l.store) {
          this._memoryStore = l.store;
          this._sendEvent("memoryUpdated", {
            action: l.action,
            memory: l.memory,
          });
        }
        return this._toolMessage({
          name: MEMORY_COMMAND_FUNCTION_ID,
          callID,
          content: l.content,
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
    _rehydrateActivatedSkillsFromHistory = (o) => {
      if (Array.isArray(o))
        for (let s of o) {
          if (s?.type === "tm_context_summary") {
            this.activatedSkillNames.clear();
            continue;
          }
          let o =
            s?.role === "tool" &&
            s?.name === undefinedBinding8.S &&
            s?.pluginResponse?.inputParams?.name;
          o && this.activatedSkillNames.add(o);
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
    _concealSkillContent = async (o) =>
      this.getConcealPluginOutputID
        ? await this.getConcealPluginOutputID(o)
        : o;
    _loadSkillHandler = async ({ callID, params }) => {
      let name,
        u = (s) =>
          this._toolErrorMessage({
            name: undefinedBinding8.S,
            callID,
            message: s,
          });
      try {
        ({ name } = JSON.parse(params || "{}"));
      } catch (error2) {
        return u("Invalid JSON arguments for load_skill.");
      }
      if ("string" != typeof name || 0 === name.length)
        return u("load_skill requires a non-empty `name` argument.");
      let c = this._advertisedSkillsByName?.get(name) || null;
      if (!c)
        return u(
          `Skill "${name}" is not available in this conversation. Choose one of the skills listed in the system prompt.`,
        );
      let d = async (s) =>
        this._toolMessage({
          name: undefinedBinding8.S,
          callID,
          content: await this._concealSkillContent(s),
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
        return d(`<skill_content name="${name}" status="already_loaded">
Skill "${name}" was already loaded earlier in this conversation. Refer to the previous tool message for its instructions.
</skill_content>`);
      this.activatedSkillNames.add(name);
      let p = c.skill || {},
        m = Array.isArray(p.resourcesIndex) ? p.resourcesIndex : [],
        h = ["", `Skill scope: skill://${name}`];
      m.length > 0
        ? h.push(
            "Resource paths are relative to this scope. Use read_skill_resource to load any of the following resources on demand:",
            "<skill_resources>",
            ...m.map((o) => {
              let s = "number" == typeof o?.size ? ` size="${o.size}"` : "";
              return `  <file path="${o?.path || ""}"${s} />`;
            }),
            "</skill_resources>",
          )
        : h.push("This skill bundles no additional resources.");
      return d(
        [
          `<skill_content name="${name}">`,
          p.body || "",
          ...h,
          "</skill_content>",
        ].join("\n"),
      );
    };
    _readSkillResourceHandler = async ({ callID, params }) => {
      let l,
        u,
        c = (s) =>
          this._toolErrorMessage({
            name: undefinedBinding8.t,
            callID,
            message: s,
          });
      try {
        let o = JSON.parse(params || "{}");
        l = o.skill;
        u = o.path;
      } catch (error2) {
        return c("Invalid JSON arguments for read_skill_resource.");
      }
      if ("string" != typeof l || 0 === l.length)
        return c("read_skill_resource requires a `skill` argument.");
      if ("string" != typeof u || 0 === u.length)
        return c("read_skill_resource requires a `path` argument.");
      let d = this._advertisedSkillsByName?.get(l) || null;
      if (!d) return c(`Skill "${l}" is not available in this conversation.`);
      if (!this.activatedSkillNames.has(l))
        return c(
          `Skill "${l}" has not been activated yet. Call load_skill first, then read its resources.`,
        );
      if (!this.loadSkillResource)
        return c("Skill resource loading is not configured for this context.");
      try {
        await this.loadSkillResource({
          skillPlugin: d,
          path: u,
        });
      } catch (error2) {
        console.error(`Failed to read skill resource ${l}/${u}`, error2);
        return c(
          `Failed to read "${u}" from skill "${l}": ` +
            (error2?.message || String(error2)),
        );
      }
      return this._toolMessage({
        name: undefinedBinding8.t,
        callID,
        content: [
          {
            type: SKILL_RESOURCE_TYPE,
            skillUUID: d.uuid,
            skill: l,
            path: u,
          },
        ],
        pluginUUID: undefinedBinding8.n,
        pluginResponse: {
          options: null,
          type: "respond_to_ai",
          inputParams: {
            skill: l,
            path: u,
          },
        },
      });
    };
    _loadSkillResourceContent = async ({ skillUUID, skill, path }) => {
      try {
        let u = await this.getPluginByUUID(skillUUID);
        if (u?.skill && this.loadSkillResource) {
          let o = await this.loadSkillResource({
            skillPlugin: u,
            path,
          });
          return buildSkillResourceContent({
            skillUUID: u.uuid,
            skillName: skill,
            resourcePath: path,
            extracted: o,
          });
        }
      } catch (error2) {
        console.error(`Failed to read skill resource ${skill}/${path}`, error2);
      }
      return `[Skill resource not available: ${skill}/${path}]`;
    };
    _resolveSkillResources = async (o) =>
      await Promise.all(
        o.map(async (o) => {
          if (
            !Array.isArray(o.content) ||
            !o.content.some((o) => o?.type === SKILL_RESOURCE_TYPE)
          )
            return o;
          let s = (
            await Promise.all(
              o.content.map((o) =>
                o?.type === SKILL_RESOURCE_TYPE
                  ? this._loadSkillResourceContent(o)
                  : o,
              ),
            )
          ).flatMap((o) =>
            "string" == typeof o
              ? [
                  {
                    type: "text",
                    text: o,
                  },
                ]
              : o,
          );
          return {
            ...o,
            content: s.every((o) => "text" === o.type)
              ? s.map((o) => o.text).join("\n")
              : s,
          };
        }),
      );
    _saveOutputAttachments = async ({ blocks, source }) => {
      if (!Array.isArray(blocks))
        return {
          blocks,
          records: [],
        };
      let l = [],
        u = [];
      for (let c of blocks) {
        if (!ATTACHMENT_FILE_TYPES.includes(c?.type)) {
          u.push(c);
          continue;
        }
        if (c.metadata?.base64)
          try {
            dataUrlToFile(c.metadata.base64);
          } catch (error2) {
            console.error(
              "Discarding invalid inline base64 content block",
              error2,
            );
            metrics.count("invalid_inline_base64_content_block", 1);
            continue;
          }
        let o = createMessageBlock({
          block: c,
          source,
        });
        l.push(o);
        u.push(toAttachmentReference(o));
      }
      if (!l.length)
        return {
          blocks: u,
          records: l,
        };
      let c = (await this.saveChatAttachments?.(l)) || l;
      for (let o of c) this._savedAttachments[o.id] = o;
      return {
        blocks: u,
        records: c,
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
        let g,
          f,
          y = await this.getPluginSettingValuesByUUID(plugin.uuid),
          _ = {
            ...resolveVariableDefaults(y, plugin.userSettings || []),
            OAUTH_PLUGIN_ACCESS_TOKEN: "",
            USER_ID: contextVariables?.USER_ID,
            CHAT_ID: contextVariables?.CHAT_ID,
          },
          b = await this._getPluginOAuthToken(plugin);
        b && (_.OAUTH_PLUGIN_ACCESS_TOKEN = b);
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
                  [plugin.uuid]: y,
                  [plugin.id]: y,
                },
              })
            )
              throw Error(
                `Missing required settings for plugin ${plugin.title}. Please set up the missing settings and try again.`,
              );
            let o = await runHTTPAction(
              httpAction,
              (0, LodashMergeBinding.default)(JSON.parse(params), _),
              {
                passwordVariableNames: getPasswordVariableNames(
                  plugin.userSettings,
                ),
                preRunCheck: async (o) => {
                  if (!(await isPublicUrl(o.url))) {
                    console.error(
                      "error checking endpoint run plugins",
                      ToolboxPayloads(o.url),
                    );
                    throw Error("Invalid endpoint");
                  }
                },
              },
            );
            g = {
              response:
                "content_blocks" === targetPluginFunction.outputType
                  ? parseContentBlocksHTTPResponse(o)
                  : o,
            };
          } catch (error2) {
            console.error("plugin run error:", error2);
            g = {
              error: "Plugin Error: " + error2.message,
            };
          }
        else if ("mcp" === implementationType) {
          let p,
            m,
            h = await this._getPluginMCPConnectorClient(plugin);
          try {
            p = JSON.parse(params);
          } catch (error2) {
            throw Error("Invalid JSON format for params: " + error2.message);
          }
          try {
            m = await h.callTool({
              serverID:
                mcpDetails?.staticServerID ||
                `${plugin.uuid}_${mcpDetails?.id}`,
              serverConfig:
                await this._getPluginFunctionMCPServerConfigWithVariables({
                  plugin,
                  pluginFunction: targetPluginFunction,
                  contextVariables,
                  oauthToken: b,
                }),
              name,
              params: p,
            });
          } catch (error2) {
            console.error("MCP plugin run error:", error2);
            throw new PluginMCPConnectionError(
              "MCP plugin run error: " + error2.message,
            );
          }
          g = {
            response: {
              content: await this._processMCPResponse({
                mcpResponse: m,
                callID,
                pluginItem: plugin,
              }),
            },
          };
        } else if ("mcp_http" === implementationType) {
          let l, d;
          try {
            l = JSON.parse(params);
          } catch (error2) {
            throw Error("Invalid JSON format for params: " + error2.message);
          }
          if (!this.getMCPClientWithLock)
            throw new PluginMCPConnectionError(
              "Remote MCP connection is not supported for this session",
            );
          try {
            d = await this.getMCPClientWithLock(
              mcpConnectionID,
              async (o) =>
                await o.runTool({
                  name,
                  params: l,
                }),
            );
          } catch (error2) {
            if (error2 instanceof AuthenticationRequiredError)
              throw new PluginMCPConnectionError(
                `Authentication failed for MCP connection "${plugin.title}". Check its settings or disable it, then try again.`,
              );
            throw error2;
          }
          g = {
            response: {
              content: await this._processMCPResponse({
                mcpResponse: d,
                callID,
                pluginItem: plugin,
              }),
            },
          };
        } else {
          if (!this.pluginRunner) throw Error("pluginRunner is not provided");
          if ("boolean" != typeof networkAccess)
            throw Error("networkAccess must be a boolean.");
          let l = await this._processAuthorizedResourcesBeforeExposing({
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
            (l.attachments = await this._resolveAttachmentParamsForPlugin({
              parameters: openaiSpec?.parameters,
              params: tryParseJson(params),
              inlineContent: !networkAccess,
            }));
          g = await this.pluginRunner.runPlugin({
            id: callID,
            name: openaiSpec.name,
            code,
            params,
            userSettings: _,
            authorizedResources: l,
            networkAccess,
            timeout: this.pluginExecutionTimeout,
          });
        }
        if (g.error) throw Error(g.error);
        let { outputType, response } = handlePluginFunctionPluginResponse({
            pluginFunction: targetPluginFunction,
            pluginResponse: g.response,
          }),
          T = "content_blocks" === outputType ? "respond_to_ai" : outputType;
        if (!T)
          throw Error(
            "Plugin output type can't be determined. Please check the plugin configuration or contact the plugin's developer.",
          );
        let P = void 0 === response ? "[Empty]" : response;
        if ("render_markdown" === T)
          f = "The output has been rendered to the user in markdown format.";
        else if ("render_html" === T)
          f = "The output has been rendered to the user in HTML format.";
        else if ("cards" === T)
          f =
            "The tool output has already been displayed to the user directly below the tool call. Do NOT repeat, embed, or link the output again in your reply; only add a short comment if needed.";
        else if ("respond_to_ai" === T) {
          if (
            "mcp" === implementationType ||
            "mcp_http" === implementationType
          ) {
            f = response.content || [];
            P = void 0;
          } else if ("content_blocks" === outputType) {
            if (
              !Array.isArray(response?.content) ||
              response.content.some((o) => !o || "string" != typeof o.type)
            )
              throw Error(
                "Structured output must be an object with a content array of blocks, each with a type.",
              );
            f = await this._processToolContentBlocks({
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
            P = void 0;
          } else {
            f =
              "string" == typeof response
                ? response
                : JSON.stringify(response, null, 2) || "";
            "string" == typeof response && (P = void 0);
          }
        } else f = "Error: Invalid output type";
        let D = [];
        if (
          "cards" === T &&
          (response.cards || []).filter(
            (o) =>
              "image" === o.type &&
              o.image?.url?.startsWith("data:image/") &&
              !o.image?.syncedAt,
          ).length
        )
          try {
            let l = response.cards.map((s) => {
                if (
                  "image" !== s.type ||
                  !s.image?.url?.startsWith("data:image/")
                )
                  return s;
                let l =
                    "string" == typeof s.image.filename &&
                    s.image.filename.trim()
                      ? s.image.filename
                          .trim()
                          .replace(/[/\\]/g, "-")
                          .replace(/\.[a-z0-9]+$/i, "")
                      : "plugin-output-" + callID,
                  u = s.image.url
                    .split(";")[0]
                    .split(":")[1]
                    .trim()
                    .toLowerCase(),
                  c = getExtensionFromMimeType(u) || u.split("/")[1];
                return {
                  id: (0, undefinedBinding3.f)(),
                  type: "tm_image_file",
                  metadata: {
                    name: `${l}.${c}`,
                    type: u,
                    alt: s.image.alt,
                    base64: s.image.url,
                  },
                };
              }),
              { blocks, records } = await this._saveOutputAttachments({
                blocks: l,
                source: {
                  kind: BLOCK_SOURCE.PLUGIN_OUTPUT,
                  pluginUUID: plugin.uuid,
                  pluginTitle: plugin.title,
                  toolCallID: callID,
                },
              });
            response.cards = blocks.map((o) =>
              o.type === ATTACHMENT_REF_TYPE
                ? {
                    ...o,
                    image: {
                      alt: records.find((s) => s.id === o.id)?.metadata?.alt,
                    },
                  }
                : o,
            );
            records.length &&
              (f += [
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
          content: f,
          pluginUUID: plugin.uuid,
          pluginResponse: {
            ...(void 0 === P
              ? {}
              : {
                  data: P,
                }),
            options: null,
            type: T,
            inputParams: tryParseJson(params),
            ...(D.length
              ? {
                  files: D,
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
      let c = [
        ...new Set(
          collectAttachmentParameterIDs({
            parameters,
            params,
          }),
        ),
      ];
      if (!c.length) return [];
      let d = (await this.getAttachmentsByIDs?.(c)) || [],
        p = c.filter((o) => !d.some((s) => s.id === o));
      if (p.length)
        throw Error(
          `Attachment not found: ${p.join(", ")}. Use an attachment id from the <CHAT_ATTACHMENTS> list.`,
        );
      inlineContent &&
        validateInlineContentLength &&
        validateInlineContentLength(
          d.reduce(
            (o, s) => o + estimateBase64Length(s.metadata?.size || 0),
            0,
          ),
        );
      let m = await this._createPresignedURLsForAttachments(d),
        h = await Promise.all(
          m.map(async (o) => {
            let s = "tm_text_file" === o.type && "string" == typeof o.text,
              u = o.sync?.url || o.metadata?.base64;
            if (!u && o.metadata?.localBlobID) {
              if (!this.blobStorageController)
                throw Error(
                  "Blob file found but blobStorageController is not provided.",
                );
              u = await this.blobStorageController.getBlobBase64(
                o.metadata.localBlobID,
              );
            }
            !u &&
              s &&
              (u =
                "" === o.text
                  ? "data:text/plain;base64,"
                  : textToBase64(o.text));
            if (inlineContent) {
              if (!u) throw Error(`Unable to load attachment: ${o.id}`);
              if (!u.startsWith("data:")) {
                if (!(await isPublicUrl(u)))
                  throw Error(`Attachment URL is not allowed: ${o.id}`);
                u = await fetchResourceBlob(u, {
                  signal: this.abortController.signal,
                  redirect: "error",
                });
              }
            }
            return {
              id: o.id,
              type: o.metadata?.type || (s ? "text/plain" : ""),
              name: o.metadata?.name || "Unknown",
              size: o.metadata?.size || 0,
              url: u,
            };
          }),
        );
      inlineContent &&
        validateInlineContentLength &&
        validateInlineContentLength(h.reduce((o, s) => o + s.url.length, 0));
      return h;
    };
    _processAuthorizedResourcesBeforeExposing = async (o) => {
      if (!o) return o;
      let s = cloneValue(o),
        { userMessage, previousRunOutput } = s;
      if (userMessage) {
        let [o] = await this._createPresignedURLsForMessageAttachments(
            await this._resolveAttachmentRefs([userMessage]),
          ),
          u = extractPluginInput(o);
        u.attachments = await Promise.all(
          u.attachments.map(async (o) => {
            if (!o.localBlobID) return o;
            if (!this.blobStorageController)
              throw Error(
                "Blob file found but blobStorageController is not provided.",
              );
            let s = await this.blobStorageController.getBlobBase64(
              o.localBlobID,
            );
            o.url = s;
            delete o.localBlobID;
            return o;
          }),
        );
        s.userMessage = u;
      }
      if (Array.isArray(previousRunOutput?.cards)) {
        let o = previousRunOutput.cards
            .filter((o) => o?.type === ATTACHMENT_REF_TYPE)
            .map((o) => o.id),
          s = (o.length && (await this.getAttachmentsByIDs?.(o))) || [],
          l = previousRunOutput.cards.map((o) => {
            if (o?.type === ATTACHMENT_REF_TYPE) {
              let l = s.find((s) => s.id === o.id);
              return l
                ? {
                    ...l,
                    image: o.image,
                  }
                : o;
            }
            return "image" === o.type && o.image?.blobID
              ? {
                  ...o,
                  type: "tm_image_file",
                  sync: {
                    url: o.image.url,
                    blobID: o.image.blobID,
                    at: o.image.syncedAt,
                  },
                }
              : o;
          });
        if (l.some((o) => "tm_image_file" === o.type)) {
          let o = await this._createPresignedURLsForAttachments(l);
          previousRunOutput.cards = await Promise.all(
            o.map(async (o) => {
              if ("tm_image_file" !== o.type) return o;
              let { base64 } = await parseAttachmentWithCache(o, {
                cacheController: this.cacheController,
                blobStorageController: this.blobStorageController,
              });
              return {
                ...o,
                type: "image",
                image: {
                  ...o.image,
                  url: base64,
                },
              };
            }),
          );
        }
      }
      return s;
    };
    getPluginAccessToken = async (o) => {
      let s = await this.getPluginUserCredentialsByUUID(o.uuid),
        l = await this.getPluginSettingValuesByUUID(o.uuid);
      return getPluginOAuthAccessToken({
        oauthCredentials: {
          PLUGIN_OAUTH_CLIENT_ID: l?.PLUGIN_OAUTH_CLIENT_ID,
          PLUGIN_OAUTH_CLIENT_SECRET: l?.PLUGIN_OAUTH_CLIENT_SECRET,
        },
        oauthConfig: this.getPluginOAuthConfig
          ? await this.getPluginOAuthConfig(o.uuid)
          : o.oauthConfig,
        pluginCredentials: s,
        onPluginOAuthTokenRefreshed: async (s) => {
          this._sendEvent("pluginOAuthTokenRefreshed", {
            pluginUUID: o.uuid,
            refreshedTokenPayload: s,
          });
        },
      });
    };
    _getPluginOAuthToken = async (o) => {
      if ("AUTH_TYPE_OAUTH" !== o.authenticationType) return null;
      let s = await this.getPluginAccessToken(o);
      if (!s) throw new PluginAuthRequiredError(o);
      return s;
    };
    _appendOutputInstructions = ({
      messages,
      generationParams,
      postMessageReminder,
    }) => {
      let u = messages.findLastIndex((o) => "user" === o.role);
      return messages.map((o, c) => {
        let d = c === u,
          p = "user" === o.role && !o.type;
        if (!d && !p) return o;
        let m = o.outputSettings || (d ? generationParams : null),
          h = [this._getOutputInstructions(m || {}), postMessageReminder]
            .filter(Boolean)
            .join("\n\n");
        return appendTextToMessage(o, h);
      });
    };
    _getOutputInstructions = (o) => {
      let s = "",
        { outputTone, outputLanguage, outputStyle, outputFormat } = o;
      return ((outputTone || outputLanguage || outputStyle) &&
        (s += `Please respond in ${[outputLanguage, outputTone ? outputTone + " tone" : "", outputStyle ? outputStyle + " style" : ""].filter(Boolean).join(", ")}.`),
      outputFormat && (s += ` ${outputFormat}.`),
      (s = [s.trim(), getOutputCustomInstructions(o)]
        .filter(Boolean)
        .join("\n\n")))
        ? "\n\n" + s
        : "";
    };
    _convertMultiResponseMessages = async (o, { modelID } = {}) =>
      o
        .map((o) => {
          if ("tm_multi_responses" === o.type) {
            let l = o.responses.find((s) => s.id === o.primaryResponseID),
              u = o.responses.find((o) => o.model === modelID);
            return (l || u || o.responses[0]).messages;
          }
          return o;
        })
        .flat();
    _resolveAttachmentRefs = async (o) =>
      await handleMessagesGetAttachmentsByIDs({
        messages: o,
        getAttachmentsByIDs: this.getAttachmentsByIDs,
      });
    _subtituteTextFromMessages = async (o) => {
      if (!this.substituteConcealedTexts) return o;
      let s = (o) => "text" === o.type,
        l = o.flatMap((o) =>
          "string" == typeof o.content
            ? [o.content]
            : Array.isArray(o.content)
              ? o.content.filter(s).map((o) => o.text)
              : [],
        ),
        u = await this.substituteConcealedTexts(l),
        c = 0,
        d = () => u[c++];
      return o.map((o) =>
        "string" == typeof o.content
          ? {
              ...o,
              content: d(),
            }
          : Array.isArray(o.content)
            ? {
                ...o,
                content: o.content.map((o) =>
                  s(o)
                    ? {
                        ...o,
                        text: d(),
                      }
                    : o,
                ),
              }
            : o,
      );
    };
    _filterOutEmptySystemMessage = (o) =>
      o.filter(
        (o) =>
          "system" !== o.role ||
          (Array.isArray(o.content)
            ? o.content.some((o) => o.text?.trim())
            : o.content?.trim()),
      );
    _createPresignedURLsForAttachments = async (o, { blobSource } = {}) => {
      if (!this.createPresignedBlobURLs || !o.length) return o;
      let l = o.filter(
          (o) =>
            SYNCABLE_BLOCK_TYPES.includes(o.type) &&
            o.sync?.url &&
            o.sync?.blobID,
        ),
        u = l.map((o) => o.sync.blobID);
      if (!u.length) return o;
      try {
        let c = await this.createPresignedBlobURLs({
            blobIDs: u,
            syncedAttachments: l,
            blobSource,
          }),
          d = new Map(c.map((o) => [o.blobID, o.url]));
        return o.map((o) => {
          let s = d.get(o.sync?.blobID);
          return s
            ? {
                ...o,
                sync: {
                  ...o.sync,
                  url: s,
                },
              }
            : o;
        });
      } catch (error2) {
        console.error(
          "Attempt to create signed URLs for attachments but failed. Error:",
          error2,
        );
        captureException(error2);
        return o;
      }
    };
    _createPresignedURLsForMessageAttachments = async (o) => {
      let s;
      if (!this.createPresignedBlobURLs) return o;
      let l = o
          .flatMap((o) => [
            ...(Array.isArray(o.content) ? o.content : []),
            ...(Array.isArray(o.metaBlobs) ? o.metaBlobs : []),
          ])
          .filter(
            (o) =>
              SYNCABLE_BLOCK_TYPES.includes(o.type) &&
              o.sync?.url &&
              o.sync?.blobID,
          ),
        u = l.map((o) => o.sync.blobID);
      if (!u.length) return o;
      try {
        let o = await this.createPresignedBlobURLs({
          blobIDs: u,
          syncedAttachments: l,
        });
        s = new Map(o.map((o) => [o.blobID, o.url]));
      } catch (error2) {
        console.error(
          "Attempt to create signed URLs for message attachments but failed. Error:",
          error2,
        );
        captureException(error2);
        return o;
      }
      let c = (o) =>
        o.map((o) => {
          let l = s.get(o.sync?.blobID);
          return l
            ? {
                ...o,
                sync: {
                  ...o.sync,
                  url: l,
                },
              }
            : o;
        });
      return o.map((o) => {
        let s = Array.isArray(o.content) ? c(o.content) : o.content,
          l = Array.isArray(o.metaBlobs) ? c(o.metaBlobs) : o.metaBlobs;
        return {
          ...o,
          content: s,
          metaBlobs: l,
        };
      });
    };
    _cutOffContextSummaries = (o) => {
      let s = o.filter((o) => "system" === o.role),
        l = o.filter((o) => "system" !== o.role),
        u = l.findLast((o) => "tm_context_summary" === o.type);
      if (!u) return o;
      let c = u.contextSummary?.contextCutOffAtUUID;
      if (!c) return o;
      let d = l.findIndex((o) => o.uuid === c);
      return -1 === d
        ? o
        : [
            ...s,
            {
              uuid: (0, undefinedBinding3.f)(),
              role: "user",
              content: u.contextSummary.content,
              appliedContextSummary: u.contextSummary,
            },
            ...l.slice(d + 1),
          ];
    };
    _createPresignedURLsForProjectTrainingFiles = async (o) => {
      if (!this.createPresignedBlobURLs || !o?.settings?.files?.length)
        return o;
      let s = await this._createPresignedURLsForAttachments(o.settings.files);
      return {
        ...o,
        settings: {
          ...o.settings,
          files: s,
        },
      };
    };
    _createPresignedURLsForAgentTrainingFiles = async (o) => {
      if (!this.createPresignedBlobURLs || !o?.trainingFiles?.length) return o;
      let s = [],
        l = [],
        u = [];
      if ("org" === o.blobSource) {
        let c = (o) =>
            SYNCABLE_BLOCK_TYPES.includes(o.type) &&
            o.sync?.url &&
            !o.sync?.blobID &&
            o.blobID,
          d = (o) => o?.includes("/hosted/blobs/"),
          p = (o.trainingFiles || []).filter(c);
        l = p
          .filter((o) => d(o.sync.url))
          .map((o) => ({
            ...o,
            sync: {
              url: o.sync.url,
              blobID: o.blobID,
            },
          }));
        s = p
          .filter((o) => !d(o.sync.url))
          .map((o) => ({
            ...o,
            sync: {
              url: o.sync.url,
              blobID: o.blobID,
            },
          }));
        u = (o.trainingFiles || []).filter((o) => !c(o));
      } else u = o.trainingFiles || [];
      let [c, d, p] = await Promise.all([
        this._createPresignedURLsForAttachments(s, {
          blobSource: "org-admin-user",
        }),
        this._createPresignedURLsForAttachments(l, {
          blobSource: "org",
        }),
        this._createPresignedURLsForAttachments(u, {
          blobSource: o.blobSource,
        }),
      ]);
      return {
        ...o,
        trainingFiles: [...c, ...d, ...p],
      };
    };
    _sendEvent = (o, s) => {
      this.emitStreamEvent
        ? this.emitStreamEvent({
            event: o,
            data: s,
          })
        : this._emitEvent(o, s);
      "messagesAdded" === o && this.emit(INTERNAL_MESSAGES_ADDED, s);
    };
    _emitEvent = (o, s) => {
      this.emit(o, s);
      this.onEventSent && this.onEventSent(o, s);
    };
    _checkDuplicatePlugins = (o) => {
      let s = new Map();
      for (let l of o)
        for (let o of getPluginFunctions(l)) {
          let u =
            "mcp" === o.implementationType
              ? o?.mcpDetails?.id
              : o?.openaiSpec?.name;
          if (u) {
            s.has(u) || s.set(u, []);
            s.get(u).push(l.title);
          }
        }
      let l = [];
      for (let [o, u] of s.entries())
        u.length > 1 &&
          l.push({
            name: o,
            titles: u,
          });
      return l;
    };
    _extractFunctionsFromPlugin = async ({ plugin, contextVariables }) =>
      (
        await Promise.all(
          getPluginFunctions(plugin).map(async (l) => {
            if (
              "http" === l.implementationType ||
              "javascript" === l.implementationType ||
              "tm_internal" === l.implementationType ||
              !l.implementationType
            ) {
              if (!l.openaiSpec)
                throw Error(
                  `Plugin function missing openaiSpec: ${plugin.title}`,
                );
              return {
                id: l.id,
                extractedOpenaiSpecs: [l.openaiSpec],
              };
            }
            if ("mcp_http" === l.implementationType) {
              let u;
              if (!this.getMCPClientWithLock)
                throw new PluginMCPConnectionError(
                  "Remote MCP connection is not supported for this session",
                );
              try {
                u = await this.cacheController({
                  cacheKey: `plugin-tool-list-${plugin.id}-${contextVariables?.chatID}`,
                  cacheGroup: "plugin-tool-list",
                  fn: () =>
                    this.getMCPClientWithLock(
                      plugin.id,
                      async (o) => await o.getTools(),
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
                id: l.id,
                name: l.name,
                extractedOpenaiSpecs: u
                  .filter(
                    (o) =>
                      !l.disabledToolNames?.length ||
                      !l.disabledToolNames.includes(o.name),
                  )
                  .map((o) => ({
                    name: o.name,
                    parameters: o.inputSchema,
                    description: o.description,
                    annotations: o.annotations,
                  })),
              };
            }
            if ("mcp" === l.implementationType) {
              let u,
                c = await this._getPluginMCPConnectorClient(plugin),
                d = await this._getPluginOAuthToken(plugin);
              try {
                u = await c.getTools({
                  serverID:
                    l.mcpDetails?.staticServerID ||
                    `${plugin.uuid}_${l.mcpDetails?.id}`,
                  serverConfig:
                    await this._getPluginFunctionMCPServerConfigWithVariables({
                      plugin,
                      pluginFunction: l,
                      contextVariables,
                      oauthToken: d,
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
              if (!u.length)
                throw new PluginMCPConnectionError(
                  `Plugin Error: MCP server returned no results, please restart the MCP server and keep it running to use MCP tools. (${plugin.title})`,
                );
              return {
                id: l.id,
                extractedOpenaiSpecs: u.map((o) => ({
                  name: o.name,
                  parameters: o.inputSchema,
                  description: o.description,
                  annotations: o.annotations,
                })),
              };
            }
            throw Error(
              `Unsupported plugin implementation type "${plugin.implementationType}" (${plugin.title} / ${plugin.id})`,
            );
          }),
        )
      ).flat();
    _getPluginMCPConnectorClient = async (o) => {
      if (o.mcpDetails?.generated && o.mcpDetails?.connector) {
        let { url, authToken } = o.mcpDetails?.connector || {};
        if (!url || !authToken)
          throw new PluginMCPConnectionError(
            `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${o.title})`,
          );
        return new McpConnectorClient({
          url,
          authToken,
        });
      }
      {
        let { MCP_CONNECTOR_URL, MCP_CONNECTOR_AUTH_TOKEN } =
          (await this.getPluginSettingValuesByUUID(o.uuid)) || {};
        if (!MCP_CONNECTOR_URL || !MCP_CONNECTOR_AUTH_TOKEN)
          throw new PluginMCPConnectionError(
            `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${o.title} / ${o.id})`,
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
      let c = Object.values(
        pluginFunction.mcpDetails?.serverConfig?.mcpServers || {},
      )[0];
      if (!c)
        throw new PluginMCPConnectionError(
          `Plugin Error: MCP server not configured. Please check your MCP server configuration and try again. (${plugin.title} / ${plugin.id})`,
        );
      let d = await this.getPluginSettingValuesByUUID(plugin.uuid),
        p = {
          ...contextVariables,
          ...resolveVariableDefaults(d, plugin.userSettings || []),
          ...(oauthToken
            ? {
                OAUTH_PLUGIN_ACCESS_TOKEN: oauthToken,
              }
            : {}),
        };
      return (0, undefinedBinding2.parseAndReplaceJSON)(JSON.stringify(c), p);
    };
    _pollBackgroundMessageResult = async () => {
      if (this.backgroundRequest) {
        if ("started" !== this.backgroundRequest.status)
          return void console.warn(
            "Background request is already finished",
            this.backgroundRequest.status,
          );
        try {
          let o,
            {
              modelID,
              characterID,
              inlineCharacterInfo,
              functionNamePluginMap,
            } = this.backgroundRequest,
            d = await this.getModelByID(modelID);
          if (!d) {
            console.error("Model not found", modelID);
            this._sendEvent("error", {
              code: "model_not_found",
              message: "Model not found: " + modelID,
            });
            return;
          }
          let p = this.getProviderWithSettingsByID(d.providerID),
            m = new Promise((s, l) => {
              o = setTimeout(() => {
                l(new BackgroundRequestTimeoutError());
                this.abortController.abort();
              }, this.backgroundRequestTimeout);
            }),
            h = await Promise.race([
              pollBackgroundMessage({
                modelInfo: d,
                providerInfo: p,
                requestID: this.backgroundRequest.id,
                signal: this.abortController.signal,
                pollProgressCallback: () => {
                  this._sendEvent("backgroundPolled");
                },
              }),
              m,
            ]).finally(() => clearTimeout(o));
          if (!h) return void this._sendEvent("aborted");
          if (h.error)
            return void this._sendEvent("error", {
              code: "model_provider_error",
              message: h.error,
            });
          await this._processMessageResult(h, {
            modelInfo: d,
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
      o,
      { inlineCharacterInfo, functionNamePluginMap, modelInfo, characterID },
    ) => {
      let response = o.response,
        usage = response.usage,
        finish = response.finish;
      this._sendEvent("tokenUsed", {
        model: modelInfo.id,
        characterID,
        usage,
        type: "message",
        recordedAt: new Date(),
      });
      let h = {
        ...o.response,
        model: modelInfo?.id,
        provider: modelInfo?.providerID || undefinedBinding10.T.id,
        inlineCharacterInfo,
        createdAt: new Date(),
        uuid: (0, undefinedBinding3.f)(),
        ...(o.response.tool_calls
          ? {
              tool_calls: (o.response.tool_calls || []).map((o) => ({
                ...o,
                pluginUUID: functionNamePluginMap[o.function?.name]?.pluginUUID,
                pluginFunctionID:
                  functionNamePluginMap[o.function?.name]?.pluginFunctionID,
                annotations:
                  functionNamePluginMap[o.function?.name]?.annotations,
              })),
            }
          : {}),
      };
      if (!h.tmMetadata?.incomplete || !h.tool_calls) {
        h.content = (
          await this._saveOutputAttachments({
            blocks: h.content,
            source: {
              kind: BLOCK_SOURCE.ASSISTANT_OUTPUT,
              model: h.model,
            },
          })
        ).blocks;
        h.metaBlobs = (
          await this._saveOutputAttachments({
            blocks: h.metaBlobs,
            source: {
              kind: BLOCK_SOURCE.INTERNAL,
            },
          })
        ).blocks;
        this._sendEvent("messagesAdded", [h]);
        ["max_tokens", "length", "model_context_window_exceeded"].includes(
          finish,
        ) && this._sendEvent("maxTokensReached");
        return h;
      }
    };
    _processMCPResponse = async ({ mcpResponse, callID, pluginItem }) => {
      let u = mcpResponse.content || [],
        c = u.some(
          (o) =>
            "text" === o.type &&
            "string" == typeof o.text &&
            "" !== o.text.trim(),
        ),
        d =
          mcpResponse.structuredContent && !c
            ? [
                {
                  type: "text",
                  text: JSON.stringify(mcpResponse.structuredContent),
                },
              ]
            : [];
      return await this._processToolContentBlocks({
        content: [...u, ...d],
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
        p = (o, l) => {
          if (l)
            try {
              return decodeURIComponent(l);
            } catch {
              return l;
            }
          let u = getExtensionFromMimeType(o) || "bin";
          return `mcp-output-${callID}.${u}`;
        },
        m = content.map((o) => {
          if ("text" === o.type)
            return {
              type: "text",
              text: o.text,
            };
          if ("image" === o.type && o.data) {
            let s = o.mimeType?.split(";")[0].trim().toLowerCase();
            return handleNameType2({
              name: p(s),
              type: s,
              base64: `data:${s};base64,${o.data}`,
            });
          }
          if ("audio" === o.type && o.data)
            return handleNameType({
              name: p(o.mimeType),
              type: o.mimeType,
              base64: `data:${o.mimeType};base64,${o.data}`,
              fileFormat: getFileFormatFromMimeType(o.mimeType),
            });
          if ("resource" === o.type && o.resource) {
            let { uri, mimeType, text, blob } = o.resource;
            if ("string" == typeof text) {
              let o = mimeType || "text/plain";
              return handleNameType({
                name: p(o, uri?.split("/").pop()),
                type: o,
                size: new TextEncoder().encode(text).length,
                base64: text ? textToBase64(text, o) : `data:${o};base64,`,
                fileFormat: DOCUMENT_FILE_FORMAT.TEXT,
                totalLines: splitLines(text).length,
              });
            }
            if ("string" == typeof blob) {
              let o = mimeType?.split(";")[0].trim().toLowerCase();
              return [
                "image/png",
                "image/jpeg",
                "image/gif",
                "image/webp",
                "image/svg+xml",
              ].includes(o)
                ? handleNameType2({
                    name: p(o, uri?.split("/").pop()),
                    type: o,
                    base64: `data:${o};base64,${blob}`,
                  })
                : handleNameType({
                    name: p(mimeType, uri?.split("/").pop()),
                    type: mimeType,
                    base64: `data:${mimeType || "application/octet-stream"};base64,${blob}`,
                    fileFormat: getFileFormatFromMimeType(mimeType),
                  });
            }
          }
          return {
            type: "text",
            text: `[Unsupported content type: ${o.type}]`,
          };
        });
      if (!m.some((o) => ATTACHMENT_FILE_TYPES.includes(o.type))) return m;
      try {
        ({ blocks, records } = await this._saveOutputAttachments({
          blocks: m,
          source,
        }));
      } catch (error2) {
        console.error("Tool output upload error", error2);
        throw new PluginOutputUploadError(
          `Unable to save tool output for "${pluginItem.title}": ${error2.message}`,
        );
      }
      return blocks.flatMap((o) => {
        let s =
          o.type === ATTACHMENT_REF_TYPE && records.find((s) => s.id === o.id);
        return s
          ? [
              o,
              {
                type: "text",
                text: formatAttachmentDescription(s),
              },
            ]
          : [o];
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
      let d,
        p = messages[messages.length - 1];
      if (!p)
        return {
          result: "no_action_needed",
        };
      let m = messages.findLastIndex((o) => o.usage?.total_tokens),
        h = messages[m];
      if (
        !h ||
        h.usage.total_tokens / modelInfo.contextLength <
          CONTEXT_SUMMARY_PERCENTAGE_THRESHOLD ||
        "tm_context_summary" === p.type ||
        messages
          .filter((o) => "system" === o.role)
          .map((o) => getMessageText(o.content).length)
          .reduce((o, s) => o + s, 0) >
          messages
            .filter((o) => "system" !== o.role)
            .map((o) => getMessageText(o.content).length)
            .reduce((o, s) => o + s, 0)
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
        d = await readOVERRIDEHOSTEDCOMPLETIONENDPOINT({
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
      if (!d)
        return {
          result: "aborted",
        };
      if (d.error || d.code)
        return {
          result: "error",
          error: d.error,
          code: d.code,
          providerStatus: d.status,
        };
      let b = [
        "<CONVERSATION_SUMMARY>",
        getMessageText(d.response.content)?.replace(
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
            content: b,
            contextCutOffAtUUID: endingMessageUUID,
            summarizedMessagesCount,
          },
          usage: d.response?.usage,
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
    restore = async (o) => {
      this.id = o.id;
      this.backgroundRequest = o.backgroundRequest;
      this.metadata = o.metadata || {};
      this.stateful = true;
      return this._pollBackgroundMessageResult();
    };
  };
}
