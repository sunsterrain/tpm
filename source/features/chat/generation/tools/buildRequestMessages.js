import { pipeAsync } from "../../../../shared/utils/asyncTasks.js";
import { getAttachmentParameterNames } from "../../../plugins/AttachmentParameterUtilities.js";
import { SystemInstructionBuilderView } from "../SystemInstructionBuilder.js";

/** Builds the full message list for the model: system instruction, prefilled and training messages, then the conversation. */
export async function buildRequestMessages(
  generator,
  {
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
  },
) {
  const hasToolboxFunction = pluginToolSets.some((item) =>
    item.extractedPluginFunctions.some((extractedPluginFunction) =>
      extractedPluginFunction.extractedOpenaiSpecs.some(
        (extractedOpenaiSpec) =>
          getAttachmentParameterNames(extractedOpenaiSpec.parameters).length > 0,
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
    (generator.getPriorityModelParams &&
      (await generator.getPriorityModelParams({
        agent: effectiveAgent,
        modelInfo: effectiveModelInfo,
      }))) ||
    (effectiveAgent?.isEnforceDefaultModel && effectiveAgent?.isEnforceModelParameters
      ? effectiveAgent?.modelParameters
      : null) ||
    generationParams;
  const systemInstruction = await SystemInstructionBuilderView(
    await generator.getSystemPrompt?.(),
    {
      contextVariables: {
        ...(contextVariables || {}),
        lastUserMessage,
      },
      modelInfo: effectiveModelInfo,
      character: await generator._createPresignedURLsForAgentTrainingFiles(effectiveAgent),
      currentProject: await generator._createPresignedURLsForProjectTrainingFiles(project),
      currentProfile: userProfile,
      plugins,
      enableKnowledgeBase: isKnowledgeBaseActive,
      dynamicContextManager: generator.dynamicContextManager,
      getKnowledgeBaseIndex: generator.getKnowledgeBaseIndex,
      getKnowledgeBaseQueryResult: generator.getKnowledgeBaseQueryResult,
      memoryStore: generator._memoryScopes.length ? await generator._getMemoryStore() : null,
      memoryScopes: generator._memoryScopes,
      chatAttachments: isToolboxAvailable ? availableAttachments : [],
      cacheController: generator.cacheController,
      blobStorageController: generator.blobStorageController,
      getPluginSettingValuesByUUID: generator.getPluginSettingValuesByUUID,
      timezoneOffset,
      enableEnhancedRendering,
    },
  );
  const promptCachingSupported =
    effectiveModelInfo.promptCachingSupported && priorityModelParams.promptCachingEnabled;
  const activeMessages = await generator._convertMultiResponseMessages(allMessages, {
    modelID: modelInfo.id,
  });
  const prepareMessages = pipeAsync([
    generator._subtituteTextFromMessages,
    generator._resolveAttachmentRefs,
    generator._resolveSkillResources,
    generator._filterOutEmptySystemMessage,
    generator._createPresignedURLsForMessageAttachments,
    (requestMessages) =>
      requestMessages.filter(
        (requestMessage) =>
          !requestMessage.contextClearedAt || requestMessage.type === "training-message",
      ),
    generator._cutOffContextSummaries,
  ]);
  const messages = await prepareMessages([
    systemInstruction,
    ...prefillMessages,
    ...promptMessages,
    ...generator._appendOutputInstructions({
      messages: activeMessages,
      generationParams,
      postMessageReminder,
    }),
  ]);
  return {
    messages,
    activeMessages,
    priorityModelParams,
    promptCachingSupported,
  };
}
