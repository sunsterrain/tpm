import { Text } from "../../shared/ui/Text.jsx";
import { AgentHeader } from "./editor/AgentHeader.jsx";
import { AgentIdentity } from "./editor/AgentIdentity.jsx";
import { AgentToolsAndSkills } from "./editor/AgentToolsAndSkills.jsx";
import { AgentMemory } from "./editor/AgentMemory.jsx";
import { UserIcon } from "../../shared/icons/libraryIcons.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { AgentEditorStack } from "./editor/AgentEditorStack.jsx";
import { AgentEditorVisibilitySection } from "./editor/AgentEditorVisibilitySection.jsx";
import { createAgentEditorRenderers } from "./editor/createAgentEditorRenderers.jsx";
import { useAgentEditorState } from "./editor/useAgentEditorState.js";
import { Box } from "../../shared/ui/Box.jsx";
import {
  AgentEditorTitleRow,
  AgentsEditorPreviewButton,
  ChatExperienceGrid,
  EditorBadgeLabel,
  EditorSectionDivider,
} from "./AgentEditorElements.jsx";
import { AgentChatExperienceSettings } from "./AgentChatExperienceSettings.jsx";

export function AgentEditor({
  editorClassName = "",
  editorHeaderClassName = "",
  character,
  userCategories = [],
  onCancel,
  onAdd,
  onUpdate,
  isUpdating,
  showPreview = true,
  showUserTags = false,
  orgUserGroups = [],
  showOrgUserVisibilityLabel = false,
  availableModels,
  knowledgeBaseTags,
  allPlugins,
  isOrgAdmin,
  instanceBaseURL,
  showUsageLimits = false,
  allowSettingModelParameters = true,
  showKnowledgeBaseSection = true,
  showModelSection = true,
  showDynamicContextSection = true,
  showTemporaryChatSection = true,
  showMemorySection = true,
  showUpdateHistory,
  historyVersions,
  onSelectHistoryVersion,
  shouldSyncTrainingFiles,
  uploadAvatarAsPublic,
  allowSelectModelAutoFill = true,
  showMemoryDisabledWarning,
}) {
  const {
    _,
    amount,
    addTrainingFiles,
    handleSaveAgent,
    handleUpdate,
    closeIfConfirmed,
    renderFieldset,
    dynamicContextEndpoints,
    overrideSystemInstruction,
    isEnforceDefaultModel,
    isEnforceAssignedPlugins,
    isEnforceSpeechSettings,
    isEnforceModelParameters,
    memoryEnabled,
    temporaryChatByDefault,
    isGeneratingFields,
    isAvatarUploading,
    isAvatarShuffling,
    isLoadingLimits,
    handleKeyDown,
    inputRef,
    isExistingCharacter,
    limits,
    tagSuggestions,
    modelParameters,
    welcomeMessageRef,
    setDynamicContextEndpoints,
    setOverrideSystemInstruction,
    setIsEnforceDefaultModel,
    setIsEnforceAssignedPlugins,
    setIsEnforceSpeechSettings,
    setIsEnforceModelParameters,
    setMemoryEnabled,
    setTemporaryChatByDefault,
    setIsAvatarUploading,
    setIsAvatarShuffling,
    setIsLoadingLimits,
    setLimits,
    setModelParameters,
    setSpeechSettings,
    setAgentTitle,
    setIsExcludedForUserTags,
    setDefaultModel,
    setAssignedPlugins,
    setTrainingDataAcessibility,
    setPinned,
    setAvatarURL,
    setCharacterDescription,
    setInstruction,
    setTrainingExamples,
    setConversationStarters,
    setTrainingFiles,
    setIsLimitedToTags,
    setUserTags,
    setTags,
    setTrainingDataTags,
    setWelcomeMessage,
    speechSettings,
    agentTitle,
    isExcludedForUserTags,
    defaultModel,
    assignedPlugins,
    trainingDataAcessibility,
    pinned,
    avatarURL,
    characterDescription,
    instruction,
    trainingExamples,
    conversationStarters,
    trainingFiles,
    isLimitedToTags,
    userTags,
    tags,
    trainingDataTags,
    textareaRef,
    welcomeMessage,
    assignedPluginList,
    pluginChoices,
    hasModelSection,
  } = useAgentEditorState({
    allPlugins,
    allowSelectModelAutoFill,
    availableModels,
    character,
    isUpdating,
    onAdd,
    onCancel,
    onUpdate,
    showModelSection,
    showUserTags,
    userCategories,
  });
  const renderDivider = () => <EditorSectionDivider />;
  const renderBadgeLabel = (label) => <EditorBadgeLabel>{label}</EditorBadgeLabel>;
  const { renderPluginChoice, agentEditorRenderers } = createAgentEditorRenderers({
    setAssignedPlugins,
    assignedPlugins,
  });
  return (
    <Stack fullHeight>
      {showPreview ? (
        <Row justify="center" mb="4" align="none">
          <AgentsEditorPreviewButton data-element-id="agents-editor-preview-button">
            <AgentEditorTitleRow>
              <UserIcon className="w-4 h-4" />
              <span>
                {agentTitle ||
                  _({
                    id: "abiI8L" /* Your character title */,
                  })}
              </span>
            </AgentEditorTitleRow>
            <Text as="div" scale="xs" tone="captionGray">
              {characterDescription ||
                _({
                  id: "BS31Ou" /* Your character description */,
                })}
            </Text>
          </AgentsEditorPreviewButton>
        </Row>
      ) : null}
      <Box
        fullHeight
        fill="white"
        className={joinClassNames("dark:bg-transparent", editorClassName || "overflow-y-auto")}
      >
        <AgentHeader
          editorHeaderClassName={editorHeaderClassName}
          avatarURL={avatarURL}
          agentTitle={agentTitle}
          _={_}
          setPinned={setPinned}
          pinned={pinned}
          isExistingCharacter={isExistingCharacter}
          showUpdateHistory={showUpdateHistory}
          historyVersions={historyVersions}
          onSelectHistoryVersion={onSelectHistoryVersion}
          handleUpdate={handleUpdate}
          isGeneratingFields={isGeneratingFields}
          isUpdating={isUpdating}
          isAvatarUploading={isAvatarUploading}
          isLoadingLimits={isLoadingLimits}
          handleSaveAgent={handleSaveAgent}
          closeIfConfirmed={closeIfConfirmed}
        />
        <ContainerBox>
          <ChatExperienceGrid
            columns={{
              "@700": 2,
            }}
          >
            <AgentIdentity
              agentEditorRenderers={agentEditorRenderers}
              inputRef={inputRef}
              _={_}
              handleKeyDown={handleKeyDown}
              agentTitle={agentTitle}
              setAgentTitle={setAgentTitle}
              isGeneratingFields={isGeneratingFields}
              isUpdating={isUpdating}
              renderFieldset={renderFieldset}
              characterDescription={characterDescription}
              setCharacterDescription={setCharacterDescription}
              tags={tags}
              setTags={setTags}
              suggestions={tagSuggestions}
              avatarURL={avatarURL}
              isAvatarUploading={isAvatarUploading}
              isAvatarShuffling={isAvatarShuffling}
              setIsAvatarShuffling={setIsAvatarShuffling}
              setAvatarURL={setAvatarURL}
              setIsAvatarUploading={setIsAvatarUploading}
              uploadAvatarAsPublic={uploadAvatarAsPublic}
              textareaRef={textareaRef}
              instruction={instruction}
              renderBadgeLabel={renderBadgeLabel}
              showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
              setInstruction={setInstruction}
              isOrgAdmin={isOrgAdmin}
              overrideSystemInstruction={overrideSystemInstruction}
              setOverrideSystemInstruction={setOverrideSystemInstruction}
            />
            <Stack as="section" fullHeight py="3">
              <Column className="m-3" gap="3">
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
          </ChatExperienceGrid>
        </ContainerBox>
      </Box>
    </Stack>
  );
}
