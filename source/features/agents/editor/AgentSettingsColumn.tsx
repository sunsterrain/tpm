import { AgentEditorStack } from "./AgentEditorStack.tsx";
import { AgentToolsAndSkills } from "./AgentToolsAndSkills.tsx";
import { AgentMemory } from "./AgentMemory.tsx";
import { AgentChatExperienceSettings } from "../AgentChatExperienceSettings.tsx";
import { AgentEditorVisibilitySection } from "./AgentEditorVisibilitySection.tsx";
import type { useAgentEditorState } from "./useAgentEditorState.ts";

interface AgentSettingsColumnProps {
  orgUserGroups: any[];
  editor: ReturnType<typeof useAgentEditorState>;
  editorOptions: any;
}

/** The right-hand column of the agent editor: model, tools and skills, memory, chat experience, and who can use the agent. */
export function AgentSettingsColumn({
  orgUserGroups,
  editor,
  editorOptions,
}: AgentSettingsColumnProps) {
  const {
    translate,
    isEnforceDefaultModel,
    isEnforceModelParameters,
    modelParameters,
    setIsEnforceDefaultModel,
    setIsEnforceModelParameters,
    setModelParameters,
    setDefaultModel,
    defaultModel,
    isEnforceAssignedPlugins,
    assignedPlugins,
    setIsEnforceAssignedPlugins,
    setAssignedPlugins,
    assignedPluginList,
    pluginChoices,
    isEnforceSpeechSettings,
    speechSettings,
    setIsEnforceSpeechSettings,
    setSpeechSettings,
    memoryEnabled,
    setMemoryEnabled,
    hasModelSection,
    trainingFiles,
    amount,
    setTrainingFiles,
    trainingDataAcessibility,
    setTrainingDataAcessibility,
    setTrainingDataTags,
    trainingDataTags,
    dynamicContextEndpoints,
    setDynamicContextEndpoints,
    trainingExamples,
    setTrainingExamples,
    isGeneratingFields,
    handleKeyDown,
    temporaryChatByDefault,
    setTemporaryChatByDefault,
    welcomeMessageRef,
    welcomeMessage,
    autoFill,
    setWelcomeMessage,
    conversationStarters,
    setConversationStarters,
    isLoadingLimits,
    limits,
    setIsLoadingLimits,
    setLimits,
    setIsExcludedForUserTags,
    setIsLimitedToTags,
    setUserTags,
    isExcludedForUserTags,
    isLimitedToTags,
    userTags,
  } = editor;
  const {
    showModelSection = true,
    allowSettingModelParameters = true,
    availableModels,
    allPlugins,
    isOrgAdmin,
    showMemorySection = true,
    showMemoryDisabledWarning,
    showOrgUserVisibilityLabel = false,
    shouldSyncTrainingFiles,
    knowledgeBaseTags,
    showKnowledgeBaseSection = true,
    showDynamicContextSection = true,
    isUpdating,
    showTemporaryChatSection = true,
    showUserTags = false,
    showUsageLimits = false,
    character,
    instanceBaseURL,
    historyVersions,
  } = editorOptions;
  return (
    <section className="h-full py-3">
      <div className="flex flex-col m-3 gap-3">
        {showModelSection ? (
          <>
            <AgentEditorStack
              translate={translate}
              allowSettingModelParameters={allowSettingModelParameters}
              isEnforceDefaultModel={isEnforceDefaultModel}
              isEnforceModelParameters={isEnforceModelParameters}
              availableModels={availableModels}
              modelParameters={modelParameters}
              setIsEnforceDefaultModel={setIsEnforceDefaultModel}
              setIsEnforceModelParameters={setIsEnforceModelParameters}
              setModelParameters={setModelParameters}
              setDefaultModel={setDefaultModel}
              defaultModel={defaultModel}
            />
            <EditorDivider />
          </>
        ) : null}
        <AgentToolsAndSkills
          translate={translate}
          isEnforceAssignedPlugins={isEnforceAssignedPlugins}
          assignedPlugins={assignedPlugins}
          setIsEnforceAssignedPlugins={setIsEnforceAssignedPlugins}
          setAssignedPlugins={setAssignedPlugins}
          assignedPluginList={assignedPluginList}
          allPlugins={allPlugins}
          pluginChoices={pluginChoices}
          isEnforceSpeechSettings={isEnforceSpeechSettings}
          speechSettings={speechSettings}
          setIsEnforceSpeechSettings={setIsEnforceSpeechSettings}
          isOrgAdmin={isOrgAdmin}
          setSpeechSettings={setSpeechSettings}
        />
        <EditorDivider />
        <AgentMemory
          showMemorySection={showMemorySection}
          translate={translate}
          memoryEnabled={memoryEnabled}
          setMemoryEnabled={setMemoryEnabled}
          showMemoryDisabledWarning={showMemoryDisabledWarning}
          hasModelSection={hasModelSection}
          trainingFiles={trainingFiles}
          showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
          defaultModel={defaultModel}
          isEnforceDefaultModel={isEnforceDefaultModel}
          shouldSyncTrainingFiles={shouldSyncTrainingFiles}
          amount={amount}
          setTrainingFiles={setTrainingFiles}
          knowledgeBaseTags={knowledgeBaseTags}
          showKnowledgeBaseSection={showKnowledgeBaseSection}
          trainingDataAcessibility={trainingDataAcessibility}
          setTrainingDataAcessibility={setTrainingDataAcessibility}
          setTags={setTrainingDataTags}
          tags={trainingDataTags}
          showDynamicContextSection={showDynamicContextSection}
          dynamicContextEndpoints={dynamicContextEndpoints}
          setDynamicContextEndpoints={setDynamicContextEndpoints}
          isUpdating={isUpdating}
          isOrgAdmin={isOrgAdmin}
          trainingExamples={trainingExamples}
          setTrainingExamples={setTrainingExamples}
          isGeneratingFields={isGeneratingFields}
          handleTextAreaFieldKeyDown={handleKeyDown}
        />
        <EditorDivider />
        <AgentChatExperienceSettings
          showTemporaryChatSection={showTemporaryChatSection}
          translate={translate}
          temporaryChatByDefault={temporaryChatByDefault}
          setTemporaryChatByDefault={setTemporaryChatByDefault}
          welcomeMessageRef={welcomeMessageRef}
          welcomeMessage={welcomeMessage}
          autoFill={autoFill}
          isGeneratingFields={isGeneratingFields}
          isUpdating={isUpdating}
          setWelcomeMessage={setWelcomeMessage}
          handleKeyDown={handleKeyDown}
          conversationStarters={conversationStarters}
          setConversationStarters={setConversationStarters}
        />
        {showUserTags ||
        showUsageLimits ||
        (character?.id && instanceBaseURL) ||
        historyVersions?.length > 0 ? (
          <>
            <EditorDivider />
            <AgentEditorVisibilitySection
              translate={translate}
              character={character}
              isGeneratingFields={isGeneratingFields}
              isLoadingLimits={isLoadingLimits}
              instanceBaseURL={instanceBaseURL}
              isOrgAdmin={isOrgAdmin}
              isUpdating={isUpdating}
              limits={limits}
              orgUserGroups={orgUserGroups}
              setIsLoadingLimits={setIsLoadingLimits}
              setLimits={setLimits}
              setIsExcludedForUserTags={setIsExcludedForUserTags}
              setIsLimitedToTags={setIsLimitedToTags}
              setTags={setUserTags}
              showUsageLimits={showUsageLimits}
              showUserTags={showUserTags}
              isExcludedForUserTags={isExcludedForUserTags}
              isLimitedToTags={isLimitedToTags}
              tags={userTags}
            />
          </>
        ) : null}
      </div>
    </section>
  );
}

function EditorDivider() {
  return <span className="mb-2.5 w-full bg-gray-100 dark:bg-zinc-700 h-px" />;
}
