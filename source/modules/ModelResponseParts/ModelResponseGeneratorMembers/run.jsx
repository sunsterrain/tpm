import {
  MAX_EXECUTION_COUNT,
  getLastHumanMessage,
  resolveEffectiveAgentAndModel,
  PluginTimeoutError,
  PluginAuthRequiredError,
  toPluginAuthRequiredDescriptor,
  PluginMCPConnectionError,
  NoMCPConnectorError,
  MCPConnectionTokenRefreshError,
  UnsupportedPluginModelError,
} from "../../ModelResponse.jsx";
import {
  getTrainingDataQuery,
  pipeAsync,
  getToolCallsFromMessage,
  getMessageText,
} from "../../ChatUtilities.jsx";
import {
  getMemoryScopes,
  createMemoryPlugin,
  getAllowedMemoryScopes,
} from "../../agents/MemoryCommandRuntime.jsx";
import { BLOCK_SOURCE } from "../../ChatStorage.jsx";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../../state/ApplicationConstants.jsx";
import {
  annotateAttachmentParameters,
  getAttachmentParameterNames,
} from "../../plugins/AttachmentParameterUtilities.jsx";
import { SystemInstructionBuilderView } from "../../chat/SystemInstructionBuilder.jsx";
import {
  GeminiRequestAdapter,
  readOVERRIDEHOSTEDCOMPLETIONENDPOINT,
} from "../../providers/GeminiRequestAdapter.jsx";
import { McpConnectorFetchError } from "../../plugins/McpConnectorClient.jsx";
import { UsageLimitReachedError } from "../../providers/UsageLimitUtilities.jsx";
import { captureException } from "@sentry/browser";
import { isSkillPlugin } from "../../ChatUtilitiesParts/helpers/buildSkillCatalogueEntry.jsx";
import { MAX_ENABLED_SKILLS } from "../../ChatUtilitiesParts/data/ChatUtilities_E.jsx";
import { buildSkillPluginFunctions } from "../../ChatUtilitiesParts/helpers/buildSkillPluginFunctions.jsx";
import { TOOLBOX_PLUGIN } from "../../Toolbox.jsx";
import { v4 as uuidv4 } from "uuid";
export async function run({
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
      this._sendEvent("queuedMessagesChanged", this.remainingQueuedMessages);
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
        filtered2 = items5.filter(Boolean).filter(isSkillPlugin);
      if (filtered2.length > MAX_ENABLED_SKILLS)
        return void this._sendEvent("error", {
          code: "skills_limit_exceeded",
          message: `Too many skills enabled in this chat (${filtered2.length}/${MAX_ENABLED_SKILLS}). Please disable some skills in the Plugins panel before sending another message.`,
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
        found = this._memoryScopes.find(({ scope }) => scope === "agent"),
        found2 = items6.find(({ scope }) => scope === "agent");
      found?.entityID !== found2?.entityID && (this._memoryStore = null);
      this._memoryScopes = items6;
      this._memoryAllowedScopes = getAllowedMemoryScopes(this._memoryScopes);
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
        value8 = items5.some((item) => item?.uuid === TOOLBOX_PLUGIN.uuid),
        items7 = [SEARCH_KB_PLUGIN.uuid, READ_KB_DOCUMENT_PLUGIN.uuid],
        items8 = effectiveModelInfo.pluginSupported
          ? [
              ...items5.filter((item) => !items7.includes(item?.uuid)),
              ...(value6 ? [SEARCH_KB_PLUGIN, READ_KB_DOCUMENT_PLUGIN] : []),
              ...(value8 && filtered3.length > 0 ? [ATTACHMENTS_PLUGIN] : []),
              ...(filtered2.length > 0
                ? [buildSkillPluginFunctions(filtered2)]
                : []),
              ...(value7 ? [value7] : []),
            ].filter(Boolean)
          : [],
        mapped = (
          await Promise.all(
            items8
              .filter(
                (item) =>
                  item.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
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
              extractedPluginFunctions: await this._extractFunctionsFromPlugin({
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
              (item.parameters.type !== "object" ||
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
              list.findIndex((item2) => item2.name === item.name) === index ||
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
        SystemInstructionBuilderViewResult = await SystemInstructionBuilderView(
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
              await this._createPresignedURLsForProjectTrainingFiles(project),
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
            getPluginSettingValuesByUUID: this.getPluginSettingValuesByUUID,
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
                !item.contextClearedAt || item.type === "training-message",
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
        if (value9.state === "executed") {
          this._sendEvent("messagesAdded", value9.messages);
          items3 = [...items3, ...value9.messages];
          continue;
        }
        if (value9.state === "wait_user_input" || value9.state === "cancelled")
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
              typeof error2 == "string"
                ? error2
                : error2?.error || error2?.message;
          code === "client_fetch_error" &&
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
        if (error2.name === "AbortError") break;
        throw error2;
      }
      if (!options) {
        this._sendEvent("streamTextChunk", null);
        this._sendEvent("aborted");
        return;
      }
      if (options.error) {
        this._sendEvent("streamTextChunk", null);
        options.code === "client_fetch_error" &&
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
              uuid: uuidv4(),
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
    if (error2.name === "AbortError") return;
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
