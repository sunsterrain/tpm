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
} from "../ModelResponse.js";
import { getTrainingDataQuery } from "../../../knowledge/knowledgeSources.js";
import { pipeAsync } from "../../../../shared/utils/asyncTasks.js";
import { getToolCallsFromMessage } from "../../conversation/messages.js";
import { getMessageText } from "../../conversation/messageText.js";
import {
  getMemoryScopes,
  createMemoryPlugin,
  getAllowedMemoryScopes,
} from "../../../agents/MemoryCommandRuntime.js";
import { BLOCK_SOURCE } from "../../../../services/storage/chatStorageHelpers.js";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.js";
import {
  annotateAttachmentParameters,
  getAttachmentParameterNames,
} from "../../../plugins/AttachmentParameterUtilities.js";
import { SystemInstructionBuilderView } from "../SystemInstructionBuilder.js";
import { createProviderToolTimer } from "../../../providers/createProviderToolTimer.js";
import { requestModelCompletion } from "../../../providers/requestModelCompletion.js";
import { McpConnectorFetchError } from "../../../plugins/McpConnectorClient.js";
import { UsageLimitReachedError } from "../../../account/UsageLimitUtilities.js";
import { captureException } from "@sentry/browser";
import {
  isSkillPlugin,
  MAX_ENABLED_SKILLS,
  buildSkillPluginFunctions,
} from "../../../agents/skills.js";
import { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.js";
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
    const modelInfo = await this.getModelByID(
      model || (await this.getDefaultSystemModel?.()),
    );
    if (!modelInfo) {
      console.error("Model not found", model);
      this._sendEvent("error", {
        code: "model_not_found",
        message: "Model not found: " + model,
      });
      return;
    }
    const isOrgRemoteModel = !!modelInfo.isOrgRemoteModel;
    const agent = agentID ? await this.getAgentByID(agentID) : null;
    this._rehydrateActivatedSkillsFromHistory(historyMessages);
    if (agentID && !agent) {
      this._sendEvent("error", {
        code: "agent_not_found",
        message: `Agent requested but not found (${agentID}). This could be because of the agent has been deleted by your admin or your data hasn't been synced to the server yet. Please try to manually sync all of your data and try again or contact support. You can also remove the AI agent from the chat to continue sending messages.`,
      });
      return;
    }
    const prefillMessages = (await this.getPrefillMessages?.()) || [];
    const postMessageReminder = await this.getPostMessageReminder?.();
    this.remainingQueuedMessages = [...(queuedMessages || [])];
    if (this.remainingQueuedMessages.length) {
      this._sendEvent("queuedMessagesChanged", this.remainingQueuedMessages);
    }
    const requestedPlugins = await Promise.all(
      pluginUUIDs.map(
        async (pluginUUID) => await this.getPluginByUUID(pluginUUID),
      ),
    );
    const filtered = requestedPlugins.filter(
      (requestedPlugin) => requestedPlugin?.disabled,
    );
    if (filtered.length) {
      this._sendEvent("error", {
        code: "plugin_disabled",
        message:
          "Some plugins are disabled by your admin and cannot be used. Please reload the page and try again. Affected plugins: " +
          filtered.map((item) => item.title).join(","),
      });
      return;
    }
    if (requestedPlugins.some((requestedPlugin) => !requestedPlugin)) {
      const filtered = pluginUUIDs.filter(
        (pluginUUID) =>
          !requestedPlugins
            .filter(Boolean)
            .find((requestedPlugin) => requestedPlugin.uuid === pluginUUID),
      );
      this._sendEvent("error", {
        code: "plugin_not_found",
        message: `Some plugins are enabled but could not be found (${filtered.join(",")}). This could be because of your data hasn't been synced to the server yet. Please try to manually sync all of your data and try again.`,
      });
      return;
    }
    const fullNameByShortName = {};
    let newMessages = [];
    let count = 0;
    for (;;) {
      let options;
      let message2;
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
      const allMessages = [...historyMessages, ...newMessages];
      const { message, text: lastUserMessage } =
        getLastHumanMessage(allMessages);
      const inlineCharacterInfo = message?.inlineCharacterInfo;
      const { effectiveAgent, effectiveModelInfo } =
        await resolveEffectiveAgentAndModel({
          agent,
          modelInfo,
          lastUserMessage: message,
          getAgentByID: this.getAgentByID,
          getModelByID: this.getModelByID,
        });
      const id = effectiveAgent?.id || null;
      const providerInfo = this.getProviderWithSettingsByID(
        effectiveModelInfo.providerID,
      );
      if (!!effectiveModelInfo.isOrgRemoteModel !== isOrgRemoteModel)
        throw Error(
          "Model source mismatch. Client-side models and server-side models cannot be mixed in the same conversation.",
        );
      const shouldQueryTrainingData = effectiveAgent
        ? getTrainingDataQuery(effectiveAgent).shouldQueryTrainingData
        : !knowledgeBaseOnlyForAgents;
      const enableKnowledgeBase2 =
        enableKnowledgeBase && shouldQueryTrainingData;
      if (
        enableKnowledgeBase2 &&
        (!this.getKnowledgeBaseIndex || !this.getKnowledgeBaseQueryResult)
      )
        throw Error(
          "Knowledge base is enabled but not provided with the required functions.",
        );
      const availablePlugins = effectiveModelInfo.pluginSupported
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
          : requestedPlugins
        : [];
      const filtered = availablePlugins.filter(Boolean).filter(isSkillPlugin);
      if (filtered.length > MAX_ENABLED_SKILLS) {
        this._sendEvent("error", {
          code: "skills_limit_exceeded",
          message: `Too many skills enabled in this chat (${filtered.length}/${MAX_ENABLED_SKILLS}). Please disable some skills in the Plugins panel before sending another message.`,
        });
        return;
      }
      this._advertisedSkillsByName = new Map(
        filtered.map((item) => [item.skill?.name, item]),
      );
      const memoryScopes =
        effectiveModelInfo.pluginSupported &&
        memorySettings &&
        this.getMemoriesByEntity
          ? getMemoryScopes({
              memorySettings,
              character: effectiveAgent,
              project,
            })
          : [];
      const found = this._memoryScopes.find(({ scope }) => scope === "agent");
      const matchingMemoryScope = memoryScopes.find(
        ({ scope }) => scope === "agent",
      );
      if (found?.entityID !== matchingMemoryScope?.entityID) {
        this._memoryStore = null;
      }
      this._memoryScopes = memoryScopes;
      this._memoryAllowedScopes = getAllowedMemoryScopes(this._memoryScopes);
      this._memoryAgentID = effectiveAgent?.id || null;
      const memoryPlugin = this._memoryScopes.length
        ? createMemoryPlugin({
            allowedScopes: this._memoryAllowedScopes,
          })
        : null;
      this._memoryRuntimePlugin = memoryPlugin;
      const filtered3 = Object.values({
        ...(await this.getChatAttachmentRegistry?.()),
        ...this._savedAttachments,
      }).filter((item) => item.source?.kind !== BLOCK_SOURCE.INTERNAL);
      const hasToolboxPlugin = availablePlugins.some(
        (availablePlugin) => availablePlugin?.uuid === TOOLBOX_PLUGIN.uuid,
      );
      const knowledgeBasePluginUUIDs = [
        SEARCH_KB_PLUGIN.uuid,
        READ_KB_DOCUMENT_PLUGIN.uuid,
      ];
      const plugins = effectiveModelInfo.pluginSupported
        ? [
            ...availablePlugins.filter(
              (availablePlugin) =>
                !knowledgeBasePluginUUIDs.includes(availablePlugin?.uuid),
            ),
            ...(enableKnowledgeBase2
              ? [SEARCH_KB_PLUGIN, READ_KB_DOCUMENT_PLUGIN]
              : []),
            ...(hasToolboxPlugin && filtered3.length > 0
              ? [ATTACHMENTS_PLUGIN]
              : []),
            ...(filtered.length > 0
              ? [buildSkillPluginFunctions(filtered)]
              : []),
            ...(memoryPlugin ? [memoryPlugin] : []),
          ].filter(Boolean)
        : [];
      const mapped = (
        await Promise.all(
          plugins
            .filter(
              (plugin) =>
                plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
                effectiveModelInfo?.providerTools?.includes(
                  plugin.providerToolID,
                ),
            )
            .map(async (plugin) =>
              !this.checkPluginUsageLimit ||
              (await this.checkPluginUsageLimit(plugin.uuid))
                ? plugin
                : null,
            ),
        )
      )
        .filter(Boolean)
        .map((item) => item.providerToolID);
      const mapped2 = (
        await Promise.all(
          plugins.map(async (plugin) => ({
            uuid: plugin.uuid,
            extractedPluginFunctions: await this._extractFunctionsFromPlugin({
              plugin,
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
                  const sliced = extractedOpenaiSpec.name
                    .replace(/[^a-zA-Z0-9_-]/g, "_")
                    .slice(0, 128);
                  if (sliced !== extractedOpenaiSpec.name) {
                    if (!fullNameByShortName[sliced]) {
                      fullNameByShortName[sliced] = extractedOpenaiSpec.name;
                    }
                    return {
                      ...extractedOpenaiSpec,
                      name: sliced,
                    };
                  }
                  return extractedOpenaiSpec;
                },
              ),
          }),
        ),
      }));
      const functions = mapped2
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
          if (
            !(
              item.parameters &&
              (item.parameters.type !== "object" || item.parameters.properties)
            )
          ) {
            item.parameters = {
              ...item.parameters,
              type: "object",
              properties: {},
            };
          }
          return {
            ...item,
            parameters: annotateAttachmentParameters(item.parameters),
          };
        })
        .filter((item, index, list) => {
          if (
            list.findIndex((candidate) => candidate.name === item.name) ===
            index
          )
            return true;
          console.warn(
            `Duplicate function name detected: ${item.name}. Ignoring duplicate.`,
          );
          return false;
        });
      const functionNamePluginMap = {};
      for (const item of mapped2) {
        for (const extractedPluginFunction of item.extractedPluginFunctions) {
          for (const extractedOpenaiSpec of extractedPluginFunction.extractedOpenaiSpecs) {
            if (!functionNamePluginMap[extractedOpenaiSpec.name]) {
              functionNamePluginMap[extractedOpenaiSpec.name] = {
                pluginUUID: item.uuid,
                pluginFunctionID: extractedPluginFunction.id,
                annotations: extractedOpenaiSpec.annotations,
                ...(fullNameByShortName[extractedOpenaiSpec.name]
                  ? {
                      originalFuncName:
                        fullNameByShortName[extractedOpenaiSpec.name],
                    }
                  : {}),
              };
            }
          }
        }
      }
      for (const [key, setKey] of Object.entries(fullNameByShortName)) {
        if (!functionNamePluginMap[setKey]) {
          functionNamePluginMap[setKey] = functionNamePluginMap[key];
        }
      }
      const hasToolboxFunction = mapped2.some((item) =>
        item.extractedPluginFunctions.some((extractedPluginFunction) =>
          extractedPluginFunction.extractedOpenaiSpecs.some(
            (extractedOpenaiSpec) =>
              getAttachmentParameterNames(extractedOpenaiSpec.parameters)
                .length > 0,
          ),
        ),
      );
      const isToolboxAvailable = hasToolboxPlugin || hasToolboxFunction;
      const promptMessages = [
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
      ];
      const priorityModelParams =
        (this.getPriorityModelParams &&
          (await this.getPriorityModelParams({
            agent: effectiveAgent,
            modelInfo: effectiveModelInfo,
          }))) ||
        (effectiveAgent?.isEnforceDefaultModel &&
        effectiveAgent?.isEnforceModelParameters
          ? effectiveAgent?.modelParameters
          : null) ||
        generationParams;
      const SystemInstructionBuilderViewResult =
        await SystemInstructionBuilderView(await this.getSystemPrompt?.(), {
          contextVariables: {
            ...(contextVariables || {}),
            lastUserMessage,
          },
          modelInfo: effectiveModelInfo,
          character:
            await this._createPresignedURLsForAgentTrainingFiles(
              effectiveAgent,
            ),
          currentProject:
            await this._createPresignedURLsForProjectTrainingFiles(project),
          currentProfile: userProfile,
          plugins,
          enableKnowledgeBase: enableKnowledgeBase2,
          dynamicContextManager: this.dynamicContextManager,
          getKnowledgeBaseIndex: this.getKnowledgeBaseIndex,
          getKnowledgeBaseQueryResult: this.getKnowledgeBaseQueryResult,
          memoryStore: this._memoryScopes.length
            ? await this._getMemoryStore()
            : null,
          memoryScopes: this._memoryScopes,
          chatAttachments: isToolboxAvailable ? filtered3 : [],
          cacheController: this.cacheController,
          blobStorageController: this.blobStorageController,
          getPluginSettingValuesByUUID: this.getPluginSettingValuesByUUID,
          timezoneOffset,
          enableEnhancedRendering,
        });
      const promptCachingSupported =
        effectiveModelInfo.promptCachingSupported &&
        priorityModelParams.promptCachingEnabled;
      const activeMessages = await this._convertMultiResponseMessages(
        allMessages,
        {
          modelID: modelInfo.id,
        },
      );
      const el = pipeAsync([
        this._subtituteTextFromMessages,
        this._resolveAttachmentRefs,
        this._resolveSkillResources,
        this._filterOutEmptySystemMessage,
        this._createPresignedURLsForMessageAttachments,
        (requestMessages) =>
          requestMessages.filter(
            (requestMessage) =>
              !requestMessage.contextClearedAt ||
              requestMessage.type === "training-message",
          ),
        this._cutOffContextSummaries,
      ]);
      const messages = await el([
        SystemInstructionBuilderViewResult,
        ...prefillMessages,
        ...promptMessages,
        ...this._appendOutputInstructions({
          messages: activeMessages,
          generationParams,
          postMessageReminder,
        }),
      ]);
      const list2Entry = messages[messages.length - 1];
      if (getToolCallsFromMessage(list2Entry).length) {
        if (
          pluginDeadlineAt &&
          Date.now() >= new Date(pluginDeadlineAt).getTime()
        ) {
          this._sendEvent("continuationRequired", {
            lastMessage: allMessages.at(-1),
          });
          return;
        }
        const toolExecution = await this._checkAndExecuteTools({
          message: list2Entry,
          plugins,
          agent: effectiveAgent,
          contextVariables,
          functionNamePluginMap,
          resources: {
            activeMessages,
            lastUserMessage: message,
            modelInfo: effectiveModelInfo,
          },
        });
        if (toolExecution.state === "executed") {
          this._sendEvent("messagesAdded", toolExecution.messages);
          newMessages = [...newMessages, ...toolExecution.messages];
          continue;
        }
        if (
          toolExecution.state === "wait_user_input" ||
          toolExecution.state === "cancelled"
        )
          break;
        throw Error("Unknown tool execution state");
      }
      const contextSummarySettings = await this.getContextSummarySettings?.();
      if (contextSummarySettings?.enabled ?? true) {
        const summarizeResult = await this._checkAndSummarizeContextIfNeeded({
          messages,
          modelInfo: effectiveModelInfo,
          providerInfo,
          characterID: id,
          contextSummarySettings,
        });
        if (summarizeResult?.result === "context_summary_added") {
          this._sendEvent("messagesAdded", [summarizeResult.summaryMessage]);
          this._sendEvent("tokenUsed", {
            model: effectiveModelInfo.id,
            characterID: id,
            usage: summarizeResult.summaryMessage?.usage,
            type: "context_summary",
            recordedAt: new Date(),
          });
          newMessages = [...newMessages, summarizeResult.summaryMessage];
          continue;
        }
        if (summarizeResult?.result === "aborted") {
          this._sendEvent("aborted");
          break;
        }
        if (summarizeResult?.result === "error") {
          const providerError = summarizeResult.error;
          const code = summarizeResult.code || providerError?.code;
          const error =
            typeof providerError == "string"
              ? providerError
              : providerError?.error || providerError?.message;
          if (code === "client_fetch_error") {
            this._sendEvent("clientFetchFailed", {
              modelID: effectiveModelInfo.id,
            });
          }
          console.error(
            "summarization error",
            JSON.stringify({
              code,
              providerStatus: summarizeResult.providerStatus,
            }),
          );
          this._sendEvent("error", {
            code: code || "model_provider_error",
            message:
              error ||
              "Could not summarize the conversation to fit the context window. Please try again.",
            providerStatus: summarizeResult.providerStatus,
          });
          break;
        }
      }
      const GeminiRequestAdapterResult = createProviderToolTimer();
      try {
        await this._checkTokenUsageLimit({
          modelID: effectiveModelInfo.id,
          characterID: id,
        });
        options = await requestModelCompletion({
          model: effectiveModelInfo.modelID,
          modelInfo: effectiveModelInfo,
          providerInfo,
          messages,
          customLLMDependencies: this.customLLMDependencies,
          options: {
            ...priorityModelParams,
            stream: generationParams.streaming,
            contextLengthOverride: effectiveModelInfo.contextLength,
            onStreamTextChunk: (chunk) => {
              const providerToolTiming =
                GeminiRequestAdapterResult.trackStream(chunk);
              const streamChunk = {
                ...chunk,
                ...(providerToolTiming
                  ? {
                      providerToolTiming,
                    }
                  : {}),
                model: effectiveModelInfo.id,
                inlineCharacterInfo,
              };
              this._sendEvent("streamTextChunk", streamChunk);
            },
            signal: this.abortController.signal,
            functions,
            providerTools: mapped,
            promptCachingEnabled: promptCachingSupported,
            onContextSkipped: (payload) => {
              this._sendEvent("contextSkipped", payload);
            },
            onAborted: () => {
              this._sendEvent("aborted");
            },
            onStreamError: (payload) => {
              this._sendEvent("streamError", payload);
            },
            thinkingOptions,
            onRequestPrepared: this.onRequestPrepared,
            cacheController: this.cacheController,
            runInBackground,
            blobStorageController: this.blobStorageController,
          },
        });
        if (options?.response) {
          const providerToolTiming = GeminiRequestAdapterResult.finish();
          options = {
            ...options,
            response: {
              ...options.response,
              ...(providerToolTiming
                ? {
                    providerToolTiming,
                  }
                : {}),
            },
          };
        }
      } catch (error) {
        if (error.name === "AbortError") break;
        throw error;
      }
      if (!options) {
        this._sendEvent("streamTextChunk", null);
        this._sendEvent("aborted");
        return;
      }
      if (options.error) {
        this._sendEvent("streamTextChunk", null);
        if (options.code === "client_fetch_error") {
          this._sendEvent("clientFetchFailed", {
            modelID: effectiveModelInfo.id,
          });
        }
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
          inlineCharacterInfo,
          functionNamePluginMap,
        };
        this._sendEvent("backgroundModeStateChanged");
        await this._pollBackgroundMessageResult();
        return;
      }
      try {
        message2 = await this._processMessageResult(options, {
          modelInfo: effectiveModelInfo,
          characterID: id,
          inlineCharacterInfo,
          functionNamePluginMap,
        });
      } finally {
        this._sendEvent("streamTextChunk", null);
      }
      newMessages = [...newMessages, message2];
      if (
        effectiveAgent?.isEnforceSpeechSettings &&
        effectiveAgent.speechSettings?.autoSpeech
      ) {
        this._sendEvent("playAudioRequested", {
          messageUUID: message2.uuid,
        });
      }
      if (!getToolCallsFromMessage(message2).length) {
        if (this.remainingQueuedMessages.length) {
          const message = {
            ...this.remainingQueuedMessages.shift(),
            uuid: uuidv4(),
            createdAt: new Date(),
          };
          const messageText = getMessageText(message.content);
          const mentionedAgentName = messageText.match(/@\[([^\]]+)\]/)?.[1];
          const mentionedAgent =
            mentionedAgentName &&
            (await this.getAgentByName(mentionedAgentName));
          if (mentionedAgent) {
            message.inlineCharacterInfo = {
              id: mentionedAgent.id,
              title: mentionedAgent.title,
            };
          }
          this._sendEvent(
            "queuedMessagesChanged",
            this.remainingQueuedMessages,
          );
          this._sendEvent("messagesAdded", [message]);
          newMessages = [...newMessages, message];
          if (queueDelaySeconds > 0) {
            await new Promise((resolve) =>
              setTimeout(resolve, 1e3 * Math.min(queueDelaySeconds, 120)),
            );
          }
          continue;
        }
        break;
      }
    }
    await Promise.all([]);
    this._sendEvent("finished", {
      reason: "success",
    });
  } catch (error) {
    if (error.name === "AbortError") return;
    if (error instanceof PluginTimeoutError) {
      this._sendEvent("error", {
        code: "plugin_timeout",
        message: error.message,
      });
      return;
    }
    if (error instanceof PluginAuthRequiredError) {
      this._sendEvent(
        "pluginAuthRequired",
        toPluginAuthRequiredDescriptor(error.plugin),
      );
      this._sendEvent("finished", {
        reason: "wait_user_input",
      });
      return;
    }
    if (error instanceof PluginMCPConnectionError) {
      this._sendEvent("error", {
        code: "plugin_mcp_connection_error",
        message: error.message,
      });
      return;
    }
    if (error instanceof NoMCPConnectorError) {
      this._sendEvent("error", {
        code: "mcp_connector_error",
        message: error.message,
      });
      return;
    }
    if (error instanceof McpConnectorFetchError) {
      this._sendEvent("error", {
        code: "mcp_connector_fetch_error",
        message: error.message,
      });
      return;
    }
    if (error instanceof MCPConnectionTokenRefreshError) {
      this._sendEvent("error", {
        code: "mcp_token_refresh_error",
        message: `MCP connection "${error.connectionName}" failed to refresh its authentication token. Please disable this MCP connection and try again, or reconnect it in the MCP settings.`,
      });
      return;
    }
    if (error instanceof UnsupportedPluginModelError) {
      this._sendEvent("error", {
        code: "unsupported_plugin_model",
        message: error.message,
      });
      return;
    }
    if (error instanceof UsageLimitReachedError) {
      this._sendEvent("error", {
        code: "reached_limit",
        message: error.message,
      });
      return;
    }
    console.error("ModelResponseGenerator error:", error);
    console.error(
      "ModelResponseGenerator stringified error:",
      JSON.stringify({
        message: error?.message,
        stack: error?.stack,
        name: error?.name,
        cause: error?.cause,
      }),
    );
    this._sendEvent("error", {
      code: "internal",
      message:
        "Internal error. Please try again or contact support if the error persists. Technical details: " +
        error.message,
    });
    captureException(
      Error("ModelResponseGeneratorError: " + error.message, {
        cause: error,
      }),
    );
  } finally {
    this._close();
  }
}
