import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { Message, Provider } from "../../../../shared/types";
import { loadRequestedPlugins } from "./loadRequestedPlugins.ts";
import { choosePluginsForReply } from "./choosePluginsForReply.ts";
import { buildToolDefinitions } from "./buildToolDefinitions.ts";
import { buildRequestMessages } from "./buildRequestMessages.ts";
import { summarizeContextIfNeeded } from "./summarizeContextIfNeeded.ts";
import { requestModelReply } from "./requestModelReply.ts";
import { sendNextQueuedMessage } from "./sendNextQueuedMessage.ts";
import { reportGenerationError } from "./reportGenerationError.ts";
import {
  MAX_EXECUTION_COUNT,
  getLastHumanMessage,
  resolveEffectiveAgentAndModel,
} from "../ModelResponse.ts";
import { getTrainingDataQuery } from "../../../knowledge/knowledgeSources.ts";
import { getToolCallsFromMessage } from "../../conversation/messages.ts";
import type { MemorySettings } from "../../../../shared/types";

export async function run(
  this: ModelResponseGenerator,
  {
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
  }: {
    model?: string | null | undefined;
    agentID?: string;
    pluginUUIDs?: string[];
    historyMessages?: any;
    contextVariables?: Record<string, any>;
    generationParams?: Record<string, any>;
    project?: any;
    userProfile?: any;
    thinkingOptions?: Record<string, any>;
    queuedMessages?: Message[];
    queueDelaySeconds?: number;
    enableKnowledgeBase?: boolean;
    knowledgeBaseOnlyForAgents?: boolean;
    memorySettings?: MemorySettings | null;
    runInBackground?: (...args: any[]) => any;
    timezoneOffset?: any;
    pluginDeadlineAt?: string | number | Date;
    enableEnhancedRendering?: boolean;
  } = {},
) {
  try {
    this._sendEvent("started");
    this._memoryProjectID = project?.id || null;
    this._memoryChatID = contextVariables?.chatID || null;
    this._memoryScopes = [];
    this._memoryAllowedScopes = [];
    this._memoryRuntimePlugin = null;
    this._memoryAgentID = null;
    this._memoryStore = null;
    const modelInfo = await this.getModelByID(model || (await this.getDefaultSystemModel?.())!);
    if (!modelInfo) {
      console.error("Model not found", model);
      this._sendEvent("error", {
        code: "model_not_found",
        message: "Model not found: " + model,
      });
      return;
    }
    const isOrgRemoteModel = !!modelInfo.isOrgRemoteModel;
    const agent = agentID ? await this.getAgentByID!(agentID) : null;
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
    const requestedPlugins = await loadRequestedPlugins(this, pluginUUIDs);
    if (!requestedPlugins) return;
    const fullNameByShortName: Record<string, any> = {};
    let newMessages: any[] = [];
    let count = 0;
    for (;;) {
      let reply;
      let responseMessage;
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
      const { message, text: lastUserMessage } = getLastHumanMessage(allMessages);
      const inlineCharacterInfo = message?.inlineCharacterInfo;
      const { effectiveAgent, effectiveModelInfo } = await resolveEffectiveAgentAndModel({
        agent: agent!,
        modelInfo,
        lastUserMessage: message,
        getAgentByID: this.getAgentByID!,
        getModelByID: this.getModelByID,
      });
      const characterID = effectiveAgent?.id || null;
      const providerInfo = this.getProviderWithSettingsByID(effectiveModelInfo.providerID);
      if (!!effectiveModelInfo.isOrgRemoteModel !== isOrgRemoteModel)
        throw Error(
          "Model source mismatch. Client-side models and server-side models cannot be mixed in the same conversation.",
        );
      const shouldQueryTrainingData = effectiveAgent
        ? getTrainingDataQuery(effectiveAgent).shouldQueryTrainingData
        : !knowledgeBaseOnlyForAgents;
      const isKnowledgeBaseActive = enableKnowledgeBase && shouldQueryTrainingData;
      if (
        isKnowledgeBaseActive &&
        (!this.getKnowledgeBaseIndex || !this.getKnowledgeBaseQueryResult)
      )
        throw Error("Knowledge base is enabled but not provided with the required functions.");
      const pluginChoice = await choosePluginsForReply(this, {
        requestedPlugins,
        effectiveAgent,
        effectiveModelInfo,
        isKnowledgeBaseActive,
        memorySettings,
        project,
      });
      if (!pluginChoice) return;
      const { plugins, availableAttachments, hasToolboxPlugin } = pluginChoice;
      const { providerTools, pluginToolSets, functions, functionNamePluginMap } =
        await buildToolDefinitions(this, {
          plugins,
          effectiveModelInfo,
          contextVariables,
          fullNameByShortName,
        });
      const { messages, activeMessages, priorityModelParams, promptCachingSupported } =
        await buildRequestMessages(this, {
          allMessages,
          availableAttachments,
          contextVariables,
          effectiveAgent,
          effectiveModelInfo,
          enableEnhancedRendering,
          generationParams,
          hasToolboxPlugin,
          isKnowledgeBaseActive,
          lastUserMessage,
          modelInfo,
          pluginToolSets,
          plugins,
          postMessageReminder,
          prefillMessages,
          project,
          timezoneOffset,
          userProfile,
        });
      const lastRequestMessage = messages[messages.length - 1];
      if (getToolCallsFromMessage(lastRequestMessage).length) {
        if (pluginDeadlineAt && Date.now() >= new Date(pluginDeadlineAt).getTime()) {
          this._sendEvent("continuationRequired", {
            lastMessage: allMessages.at(-1),
          });
          return;
        }
        const toolExecution = await this._checkAndExecuteTools({
          message: lastRequestMessage,
          plugins,
          agent: effectiveAgent,
          contextVariables: contextVariables!,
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
        if (toolExecution.state === "wait_user_input" || toolExecution.state === "cancelled") break;
        throw Error("Unknown tool execution state");
      }
      const { summaryMessage, shouldStop } = await summarizeContextIfNeeded(this, {
        messages,
        effectiveModelInfo,
        providerInfo: providerInfo as Provider,
        characterID,
      });
      if (summaryMessage) {
        newMessages = [...newMessages, summaryMessage];
        continue;
      }
      if (shouldStop) break;
      try {
        reply = await requestModelReply(this, {
          characterID,
          effectiveModelInfo,
          functions,
          generationParams,
          inlineCharacterInfo,
          messages,
          priorityModelParams,
          promptCachingSupported,
          providerInfo: providerInfo as Provider,
          providerTools,
          runInBackground,
          thinkingOptions,
        });
      } catch (error: any) {
        if (error.name === "AbortError") break;
        throw error;
      }
      if (!reply) {
        this._sendEvent("streamTextChunk", null);
        this._sendEvent("aborted");
        return;
      }
      if (reply.error) {
        this._sendEvent("streamTextChunk", null);
        if (reply.code === "client_fetch_error") {
          this._sendEvent("clientFetchFailed", {
            modelID: effectiveModelInfo.id,
          });
        }
        this._sendEvent("error", {
          code: reply.code || "model_provider_error",
          message: reply.error,
          providerStatus: reply.status,
        });
        return;
      }
      if (reply.backgroundRequestID) {
        this._sendEvent("streamTextChunk", null);
        this.stateful = true;
        this.backgroundRequest = {
          id: reply.backgroundRequestID,
          modelID: effectiveModelInfo.id,
          characterID,
          status: "started",
          inlineCharacterInfo,
          functionNamePluginMap,
        };
        this._sendEvent("backgroundModeStateChanged");
        await this._pollBackgroundMessageResult();
        return;
      }
      try {
        responseMessage = await this._processMessageResult(reply, {
          modelInfo: effectiveModelInfo,
          characterID,
          inlineCharacterInfo,
          functionNamePluginMap,
        });
      } finally {
        this._sendEvent("streamTextChunk", null);
      }
      newMessages = [...newMessages, responseMessage];
      if (effectiveAgent?.isEnforceSpeechSettings && effectiveAgent.speechSettings?.autoSpeech) {
        this._sendEvent("playAudioRequested", {
          messageUUID: responseMessage.uuid,
        });
      }
      if (!getToolCallsFromMessage(responseMessage).length) {
        if (this.remainingQueuedMessages.length) {
          const queuedMessage = await sendNextQueuedMessage(this, queueDelaySeconds);
          newMessages = [...newMessages, queuedMessage];
          continue;
        }
        break;
      }
    }
    await Promise.all([]);
    this._sendEvent("finished", {
      reason: "success",
    });
  } catch (error: any) {
    reportGenerationError(this, error);
  } finally {
    this._close();
  }
}
