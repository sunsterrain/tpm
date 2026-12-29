import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { AgentEditorStack } from "./AgentEditorStack.tsx";
import { AgentToolsAndSkills } from "./AgentToolsAndSkills.tsx";
import { AgentMemory } from "./AgentMemory.tsx";
import { AgentChatExperienceSettings } from "../AgentChatExperienceSettings.tsx";
import { AgentEditorVisibilitySection } from "./AgentEditorVisibilitySection.tsx";
import type { useAgentEditorState } from "./useAgentEditorState.ts";
import type { ReactElement, ReactNode } from "react";

interface AgentSettingsColumnProps {
  renderBadgeLabel: (label: number | string | null) => ReactNode;
  agentEditorRenderers: (
    value:
      | bigint
      | Iterable<ReactNode>
      | Promise<ReactNode>
      | { sectionCode: string; title: string; indicator: () => void; children: ReactElement }
      | ReactNode,
  ) => void;
  renderDivider: () => ReactNode;
  renderPluginChoice: (value: { title: ReactNode; plugins: any }) => ReactNode;
  orgUserGroups: any[];
  editor: ReturnType<typeof useAgentEditorState>;
  editorOptions: any;
}

/** The right-hand column of the agent editor: model, tools and skills, memory, chat experience, and who can use the agent. */
export function AgentSettingsColumn({
  renderBadgeLabel,
  agentEditorRenderers,
  renderDivider,
  renderPluginChoice,
  orgUserGroups,
  editor,
  editorOptions,
}: AgentSettingsColumnProps) {
  const {
    _,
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
    addTrainingFiles,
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
    renderFieldset,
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
    <Stack as="section" fullHeight py="3">
      <Column margin="3" gap="3">
        {showModelSection ? (
          <>
            <AgentEditorStack
              _={_}
              allowSettingModelParameters={allowSettingModelParameters}
              renderBadgeLabel={renderBadgeLabel}
              agentEditorRenderers={agentEditorRenderers}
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
            {renderDivider()}
          </>
        ) : null}
        <AgentToolsAndSkills
          agentEditorRenderers={agentEditorRenderers}
          _={_}
          isEnforceAssignedPlugins={isEnforceAssignedPlugins}
          renderBadgeLabel={renderBadgeLabel}
          assignedPlugins={assignedPlugins}
          setIsEnforceAssignedPlugins={setIsEnforceAssignedPlugins}
          setAssignedPlugins={setAssignedPlugins}
          assignedPluginList={assignedPluginList}
          allPlugins={allPlugins}
          renderPluginChoice={renderPluginChoice}
          pluginChoices={pluginChoices}
          isEnforceSpeechSettings={isEnforceSpeechSettings}
          speechSettings={speechSettings}
          setIsEnforceSpeechSettings={setIsEnforceSpeechSettings}
          isOrgAdmin={isOrgAdmin}
          setSpeechSettings={setSpeechSettings}
        />
        {renderDivider()}
        <AgentMemory
          showMemorySection={showMemorySection}
          agentEditorRenderers={agentEditorRenderers}
          _={_}
          memoryEnabled={memoryEnabled}
          renderBadgeLabel={renderBadgeLabel}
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
          addTrainingFiles={addTrainingFiles}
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
        {renderDivider()}
        <AgentChatExperienceSettings
          showTemporaryChatSection={showTemporaryChatSection}
          agentEditorRenderers={agentEditorRenderers}
          _={_}
          temporaryChatByDefault={temporaryChatByDefault}
          renderBadgeLabel={renderBadgeLabel}
          setTemporaryChatByDefault={setTemporaryChatByDefault}
          welcomeMessageRef={welcomeMessageRef}
          welcomeMessage={welcomeMessage}
          renderFieldset={renderFieldset}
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
            {renderDivider()}
            <AgentEditorVisibilitySection
              _={_}
              renderBadgeLabel={renderBadgeLabel}
              agentEditorRenderers={agentEditorRenderers}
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
      </Column>
    </Stack>
  );
}
