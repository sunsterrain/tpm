import "../icons/LoadingSpinner.jsx";
import "../ui/ConfirmationButton.jsx";
import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import { AgentHeader } from "./AgentEditorViews/AgentHeader.jsx";
import { AgentIdentity } from "./AgentEditorViews/AgentIdentity.jsx";
import { AgentsEditorAssignPluginsCheckbox } from "./AgentEditorViews/AgentsEditorAssignPluginsCheckbox.jsx";
import { AgentMemory } from "./AgentEditorViews/AgentMemory.jsx";
import "../Agents.jsx";
import "../providers/UsageLimitUtilities.jsx";
import "../providers/ModelParametersEditor.jsx";
import "../agents/PromptTagsInput.jsx";
import { UserIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import "../plugins/PluginIcon.jsx";
import "../agents/DynamicContextEndpointEditor.jsx";
import "../icons/ReactIconsStrokePack.jsx";
import "../state/ApplicationConstants.jsx";
import "../ChatStorage.jsx";
import "../chat/ChatRuntimeContext.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import "../ChatUtilities.jsx";
import "../ModelResponse.jsx";
import { Trans } from "@lingui/react";
import "react-hot-toast";
import "./MagicWandIcon.jsx";
import "@headlessui/react";
import "@headlessui/react";
import "./SettingsCharacterSpeechSourceSelect.jsx";
import "./AdminLimitsAssignedLimitItem.jsx";
import "./AgentsWidgetDirectUrlLink.jsx";
import "../components/ui/Button.jsx";

import { Stack } from "../components/ui/Stack.jsx";

import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import "../components/common/SpacedDisclosure.jsx";
import { GrayCaptionBlock } from "../components/common/GrayCaptionBlock.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";

import "../components/ui/Field.jsx";
import "../components/common/StartBorderedBlock.jsx";
import "./AgentEditorHandlers/prepareTrainingFiles.jsx";
import "./AgentEditorHandlers/saveAgent.jsx";
import "./AgentEditorHandlers/generateAgentFields.jsx";
import "./AgentEditorSections/AgentsEditorAutoFillModelButton.jsx";
import "./AgentEditorSections/AgentsEditorAssignModelCheckbox.jsx";
import { AgentEditorStack } from "./AgentEditorSections/AgentEditorStack.jsx";
import { AgentsEditorConversationStarterAddButton } from "./AgentEditorSections/AgentsEditorConversationStarterAddButton.jsx";
import "./AgentEditorSections/AgentsEditorVisibilitySelect.jsx";
import { AgentEditorVisibilitySection } from "./AgentEditorSections/AgentEditorVisibilitySection.jsx";
import { createAgentEditorRenderers } from "./AgentEditorHooks/createAgentEditorRenderers.jsx";
import { useAgentEditorState } from "./AgentEditorHooks/useAgentEditorState.jsx";
import { Box } from "../components/ui/Box.jsx";

import { AgentTextArea } from "../components/fields/AgentTextArea.jsx";
import { FormGroupCaption } from "../components/text/FormGroupCaption.jsx";
import {
  AgentEditorTitleRow,
  AgentsEditorPreviewButton,
  ChatExperienceGrid,
  EditorBadgeLabel,
  EditorSectionDivider,
} from "./AgentEditorElements.jsx";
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
    enabled,
    isEnforceDefaultModel,
    isEnforceAssignedPlugins,
    isEnforceSpeechSettings,
    isEnforceModelParameters,
    memoryEnabled,
    temporaryChatByDefault,
    agentEditorStateFlag: isCreating,
    isAvatarUploading,
    isAvatarShuffling,
    isLoadingLimits,
    handleKeyDown,
    inputRef,
    isExistingCharacter,
    agentEditorActionsItems: agentEditorStateItems,
    limits,
    mapped,
    modelParameters,
    ref: agentEditorStateRef,
    setDynamicContextEndpoints,
    setEnabled,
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
    setState,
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
    setState9,
    setTags,
    setTags2,
    setWelcomeMessage,
    speechSettings,
    state: characterTitle,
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
    agentEditorState11: agentEditorState14,
    tags,
    tags2,
    textareaRef,
    agentEditorStateValue,
    agentEditorStateValue2,
    pluginChoices,
    agentEditorStateValue4,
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
  const renderSpan = () => <EditorSectionDivider />;
  const renderSpan2 = (label) => <EditorBadgeLabel>{label}</EditorBadgeLabel>;
  const { component, agentEditorRenderers } = createAgentEditorRenderers({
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
                {characterTitle ||
                  _({
                    id: "abiI8L" /* Your character title */,
                  })}
              </span>
            </AgentEditorTitleRow>
            <GrayCaptionBlock>
              {characterDescription ||
                _({
                  id: "BS31Ou" /* Your character description */,
                })}
            </GrayCaptionBlock>
          </AgentsEditorPreviewButton>
        </Row>
      ) : null}
      <Box
        fullHeight
        fill="white"
        className={joinClassNames(
          "dark:bg-transparent",
          editorClassName || "overflow-y-auto",
        )}
      >
        <AgentHeader
          editorHeaderClassName={editorHeaderClassName}
          avatarURL={avatarURL}
          characterTitle={characterTitle}
          _={_}
          setState={setPinned}
          pinned={pinned}
          isExistingCharacter={isExistingCharacter}
          showUpdateHistory={showUpdateHistory}
          historyVersions={historyVersions}
          onSelectHistoryVersion={onSelectHistoryVersion}
          handleThemedButtonClick={handleUpdate}
          agentEditorStateFlag={isCreating}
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
              characterTitle={characterTitle}
              setState={setState}
              agentEditorStateFlag={isCreating}
              isUpdating={isUpdating}
              renderFieldset={renderFieldset}
              characterDescription={characterDescription}
              setCharacterDescription={setCharacterDescription}
              tags={tags}
              setTags={setTags}
              suggestions={mapped}
              avatarURL={avatarURL}
              isAvatarUploading={isAvatarUploading}
              isAvatarShuffling={isAvatarShuffling}
              setIsAvatarShuffling={setIsAvatarShuffling}
              setAvatarURL={setAvatarURL}
              handleLoadingStateChanged={setIsAvatarUploading}
              uploadAvatarAsPublic={uploadAvatarAsPublic}
              textareaRef={textareaRef}
              instruction={instruction}
              renderSpan={renderSpan2}
              showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
              setInstruction={setInstruction}
              isOrgAdmin={isOrgAdmin}
              enabled={enabled}
              setEnabled={setEnabled}
            />
            <Stack as="section" fullHeight py="3">
              <Column className="m-3" gap="3">
                {showModelSection ? (
                  <>
                    <AgentEditorStack
                      _={_}
                      allowSettingModelParameters={allowSettingModelParameters}
                      renderSpan={renderSpan2}
                      agentEditorRenderers={agentEditorRenderers}
                      isEnforceDefaultModel={isEnforceDefaultModel}
                      isEnforceModelParameters={isEnforceModelParameters}
                      agentEditorStateItems={agentEditorStateItems}
                      modelParameters={modelParameters}
                      setIsEnforceDefaultModel={setIsEnforceDefaultModel}
                      setIsEnforceModelParameters={setIsEnforceModelParameters}
                      setModelParameters={setModelParameters}
                      setDefaultModel={setDefaultModel}
                      defaultModel={defaultModel}
                    />
                    {renderSpan()}
                  </>
                ) : null}
                <AgentsEditorAssignPluginsCheckbox
                  agentEditorRenderers={agentEditorRenderers}
                  _={_}
                  isEnforceAssignedPlugins={isEnforceAssignedPlugins}
                  renderSpan={renderSpan2}
                  assignedPlugins={assignedPlugins}
                  setIsEnforceAssignedPlugins={setIsEnforceAssignedPlugins}
                  setState={setAssignedPlugins}
                  agentEditorStateValue={agentEditorStateValue2}
                  allPlugins={allPlugins}
                  component={component}
                  pluginChoices={pluginChoices}
                  isEnforceSpeechSettings={isEnforceSpeechSettings}
                  speechSettings={speechSettings}
                  setIsEnforceSpeechSettings={setIsEnforceSpeechSettings}
                  isOrgAdmin={isOrgAdmin}
                  setSpeechSettings={setSpeechSettings}
                />
                {renderSpan()}
                <AgentMemory
                  showMemorySection={showMemorySection}
                  agentEditorRenderers={agentEditorRenderers}
                  _={_}
                  memoryEnabled={memoryEnabled}
                  renderSpan={renderSpan2}
                  setMemoryEnabled={setMemoryEnabled}
                  showMemoryDisabledWarning={showMemoryDisabledWarning}
                  agentEditorStateValue={agentEditorStateValue4}
                  trainingFiles={trainingFiles}
                  showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
                  defaultModel={defaultModel}
                  isEnforceDefaultModel={isEnforceDefaultModel}
                  shouldSyncTrainingFiles={shouldSyncTrainingFiles}
                  amount={amount}
                  setState={setTrainingFiles}
                  tG={addTrainingFiles}
                  knowledgeBaseTags={knowledgeBaseTags}
                  showKnowledgeBaseSection={showKnowledgeBaseSection}
                  trainingDataAcessibility={trainingDataAcessibility}
                  setTrainingDataAcessibility={setTrainingDataAcessibility}
                  setTags={setTags2}
                  tags={tags2}
                  showDynamicContextSection={showDynamicContextSection}
                  dynamicContextEndpoints={dynamicContextEndpoints}
                  setDynamicContextEndpoints={setDynamicContextEndpoints}
                  isUpdating={isUpdating}
                  isOrgAdmin={isOrgAdmin}
                  trainingExamples={trainingExamples}
                  setTrainingExamples={setTrainingExamples}
                  agentEditorStateFlag={isCreating}
                  handleTextAreaFieldKeyDown={handleKeyDown}
                />
                {renderSpan()}
                <Column gap="1">
                  <FormGroupCaption>
                    <Trans id="TFf1iY" /* Chat experience */ />
                  </FormGroupCaption>
                  {showTemporaryChatSection
                    ? agentEditorRenderers({
                        sectionCode: "temporary-chat",
                        title: _({
                          id: "Sng7u2" /* Temporary chat */,
                        }),
                        indicator: () => {
                          if (temporaryChatByDefault)
                            return renderSpan2(
                              _({
                                id: "RxzN1M" /* Enabled */,
                              }),
                            );
                        },
                        children: (
                          <LabeledToggleSwitch
                            data-element-id="agents-editor-temporary-chat-checkbox"
                            className="text-gray-200"
                            label={_({
                              id: "nvFwrl" /* Enable temporary chat by default */,
                            })}
                            description={_({
                              id: "7BpEuY" /* New chats with this AI agent will start as temporary chats. Temporary chats are not saved... */,
                            })}
                            enabled={temporaryChatByDefault}
                            setEnabled={setTemporaryChatByDefault}
                          />
                        ),
                      })
                    : null}
                  {agentEditorRenderers({
                    sectionCode: "welcome-message",
                    title: _({
                      id: "_IAPcI" /* Welcome message */,
                    }),
                    autoFocusedRef: agentEditorStateRef,
                    indicator: () => {
                      if (agentEditorStateValue?.length > 0)
                        return renderSpan2(
                          _({
                            id: "0s2GxV" /* {welcomeMessageLength} characters */,
                            values: {
                              welcomeMessageLength:
                                agentEditorStateValue.length,
                            },
                          }),
                        );
                    },
                    children: (
                      <Stack space="2">
                        <SplitRow gap="3">
                          <GrayCaptionBlock>
                            <Trans
                              id="jherDw" /* The first message to send to the user when start a new chat. */
                            />
                          </GrayCaptionBlock>
                          {renderFieldset("welcome-message")}
                        </SplitRow>
                        <AgentTextArea
                          ref={agentEditorStateRef}
                          data-element-id="ai-characters-welcome-message-input"
                          disabled={isCreating || isUpdating}
                          rows={3}
                          placeholder={_({
                            id: "C9r-t2" /* Hello, I'm a life coach. How can I help you today? */,
                          })}
                          value={agentEditorStateValue}
                          onChange={(event) =>
                            setWelcomeMessage(event.target.value)
                          }
                          onKeyDown={handleKeyDown}
                        />
                      </Stack>
                    ),
                  })}
                  {agentEditorRenderers({
                    sectionCode: "conversation-starters",
                    title: _({
                      id: "sogJwa" /* Conversation starters */,
                    }),
                    indicator: () => {
                      if (conversationStarters?.length > 0)
                        return renderSpan2(conversationStarters.length);
                    },
                    dataElementId: "ai-characters-conversation-starters",
                    children: (
                      <>
                        <GrayCaptionBlock>
                          <Trans
                            id="yAyOUJ" /* Suggest some first messages for the user to select from in the beginning of the conversati... */
                          />
                        </GrayCaptionBlock>
                        <AgentsEditorConversationStarterAddButton
                          _={_}
                          agentEditorStateFlag={isCreating}
                          isUpdating={isUpdating}
                          setConversationStarters={setConversationStarters}
                          conversationStarters={conversationStarters}
                        />
                      </>
                    ),
                  })}
                </Column>
                {showUserTags ||
                showUsageLimits ||
                (character?.id && instanceBaseURL) ||
                historyVersions?.length > 0 ? (
                  <>
                    {renderSpan()}
                    <AgentEditorVisibilitySection
                      _={_}
                      renderSpan={renderSpan2}
                      agentEditorRenderers={agentEditorRenderers}
                      character={character}
                      agentEditorStateFlag={isCreating}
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
                      setTags={setState9}
                      showUsageLimits={showUsageLimits}
                      showUserTags={showUserTags}
                      isExcludedForUserTags={isExcludedForUserTags}
                      isLimitedToTags={isLimitedToTags}
                      tags={agentEditorState14}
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
