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
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import "../components/common/SpacedDisclosure.jsx";
import { GrayCaptionBlock } from "../components/common/GrayCaptionBlock.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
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
import { Button } from "../components/ui/Button.jsx";
import { GrowingTextArea } from "../components/ui/GrowingTextArea.jsx";
import { Text } from "../components/ui/Text.jsx";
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
    callback3: addTrainingFiles,
    callback4: handleSaveAgent,
    callback5: handleUpdate,
    callback8: closeIfConfirmed,
    renderFieldset,
    dynamicContextEndpoints,
    enabled,
    enabled2,
    enabled3,
    enabled4,
    enabled5,
    enabled6,
    enabled7,
    agentEditorStateFlag,
    agentEditorStateFlag2,
    agentEditorStateFlag3,
    agentEditorStateFlag4,
    handleKeyDown,
    inputRef,
    isMissing,
    agentEditorActionsItems: agentEditorStateItems,
    limits,
    mapped,
    modelParameters,
    ref: agentEditorStateRef,
    setDynamicContextEndpoints,
    setEnabled,
    setEnabled2,
    setEnabled3,
    setEnabled4,
    setEnabled5,
    setEnabled6,
    setEnabled7,
    setFlag2: setFlag,
    setFlag3,
    setFlag4,
    setLimits,
    setModelParameters,
    setSpeechSettings,
    setState,
    setState10,
    setState11,
    setState12,
    setState13,
    setState14,
    setState2,
    setState3,
    setState4,
    setState5,
    setState6,
    setState7,
    setState8,
    setState9,
    setTags,
    setTags2,
    setValue2: setValue,
    speechSettings,
    state: agentEditorState,
    isExcludedForUserTags: agentEditorState2,
    agentEditorState: agentEditorState3,
    agentEditorState2: agentEditorState4,
    trainingDataAcessibility: agentEditorState5,
    agentEditorState3: agentEditorState6,
    agentEditorState4: agentEditorState7,
    agentEditorState5: agentEditorState8,
    agentEditorState6: agentEditorState9,
    agentEditorState7: agentEditorState10,
    agentEditorState8: agentEditorState11,
    agentEditorState9: agentEditorState12,
    agentEditorState10: agentEditorState13,
    agentEditorState11: agentEditorState14,
    tags,
    tags2,
    textareaRef,
    agentEditorStateValue,
    agentEditorStateValue2,
    agentEditorStateValue3,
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
  const renderSpan = () => (
    <Text
      mb="2.5"
      fullWidth
      fill="grayMist"
      className="dark:bg-zinc-700 h-px"
    />
  );
  const renderSpan2 = (label) => (
    <Text
      tone="grayLight"
      layout="inlineRow"
      scale="xs"
      weight="medium"
      rounded="md"
      px="2"
      py="0.5"
      ms="1"
      className="sm:ms-2 bg-gray-500/10 dark:bg-gray-700"
    >
      {label}
    </Text>
  );
  const { component, agentEditorRenderers } = createAgentEditorRenderers({
    setState12,
    agentEditorState: agentEditorState4,
  });
  return (
    <Stack fullHeight>
      {showPreview ? (
        <Row justify="center" mb="4" align="none">
          <Button
            data-element-id="agents-editor-preview-button"
            layout="column"
            line="grayMid"
            rounded="xl"
            fullWidth
            padding="card"
            align="start"
            border
            overflowHidden
            shadow="sm"
            justify="start"
            className="items-start"
          >
            <CenteredRow
              textSize="lg"
              weight="semibold"
              mb="2"
              spaceX="2"
              leading="6"
            >
              <UserIcon className="w-4 h-4" />
              <span>
                {agentEditorState ||
                  _({
                    id: "abiI8L" /* Your character title */,
                  })}
              </span>
            </CenteredRow>
            <GrayCaptionBlock>
              {agentEditorState8 ||
                _({
                  id: "BS31Ou" /* Your character description */,
                })}
            </GrayCaptionBlock>
          </Button>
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
          agentEditorState={agentEditorState7}
          agentEditorState2={agentEditorState}
          _={_}
          setState={setState14}
          agentEditorState3={agentEditorState6}
          isMissing={isMissing}
          showUpdateHistory={showUpdateHistory}
          historyVersions={historyVersions}
          onSelectHistoryVersion={onSelectHistoryVersion}
          handleThemedButtonClick={handleUpdate}
          agentEditorStateFlag={agentEditorStateFlag}
          isUpdating={isUpdating}
          agentEditorStateFlag2={agentEditorStateFlag2}
          agentEditorStateFlag3={agentEditorStateFlag4}
          handleThemedButtonClick2={handleSaveAgent}
          handleThemedButtonClick3={closeIfConfirmed}
        />
        <ContainerBox>
          <ResponsiveGrid
            columns={{
              "@700": 2,
            }}
            className="@[700px]:divide-y-0 @[700px]:divide-x flex-1 dark:divide-zinc-700 divide-y divide-x-0 h-auto sm:h-full pt-16 sm:pt-0"
          >
            <AgentIdentity
              agentEditorRenderers={agentEditorRenderers}
              inputRef={inputRef}
              _={_}
              handleKeyDown={handleKeyDown}
              agentEditorState={agentEditorState}
              setState={setState}
              agentEditorStateFlag={agentEditorStateFlag}
              isUpdating={isUpdating}
              renderFieldset={renderFieldset}
              agentEditorState2={agentEditorState8}
              setState2={setState3}
              tags={tags}
              setTags={setTags}
              suggestions={mapped}
              agentEditorState3={agentEditorState7}
              agentEditorStateFlag2={agentEditorStateFlag2}
              agentEditorStateFlag3={agentEditorStateFlag3}
              setFlag={setFlag3}
              setState3={setState2}
              handleLoadingStateChanged={setFlag}
              uploadAvatarAsPublic={uploadAvatarAsPublic}
              textareaRef={textareaRef}
              agentEditorState4={agentEditorState9}
              renderSpan={renderSpan2}
              showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
              setState4={setState4}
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
                      enabled2={enabled2}
                      enabled5={enabled5}
                      agentEditorStateItems={agentEditorStateItems}
                      modelParameters={modelParameters}
                      setEnabled2={setEnabled2}
                      setEnabled5={setEnabled5}
                      setModelParameters={setModelParameters}
                      setState11={setState11}
                      agentEditorState={agentEditorState3}
                    />
                    {renderSpan()}
                  </>
                ) : null}
                <AgentsEditorAssignPluginsCheckbox
                  agentEditorRenderers={agentEditorRenderers}
                  _={_}
                  enabled3={enabled3}
                  renderSpan={renderSpan2}
                  agentEditorState={agentEditorState4}
                  setEnabled3={setEnabled3}
                  setState={setState12}
                  agentEditorStateValue={agentEditorStateValue2}
                  allPlugins={allPlugins}
                  component={component}
                  agentEditorStateValue2={agentEditorStateValue3}
                  enabled4={enabled4}
                  speechSettings={speechSettings}
                  setEnabled4={setEnabled4}
                  isOrgAdmin={isOrgAdmin}
                  setSpeechSettings={setSpeechSettings}
                />
                {renderSpan()}
                <AgentMemory
                  showMemorySection={showMemorySection}
                  agentEditorRenderers={agentEditorRenderers}
                  _={_}
                  enabled6={enabled6}
                  renderSpan={renderSpan2}
                  setEnabled6={setEnabled6}
                  showMemoryDisabledWarning={showMemoryDisabledWarning}
                  agentEditorStateValue={agentEditorStateValue4}
                  agentEditorState={agentEditorState12}
                  showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
                  agentEditorState2={agentEditorState3}
                  enabled2={enabled2}
                  shouldSyncTrainingFiles={shouldSyncTrainingFiles}
                  amount={amount}
                  setState={setState7}
                  tG={addTrainingFiles}
                  knowledgeBaseTags={knowledgeBaseTags}
                  showKnowledgeBaseSection={showKnowledgeBaseSection}
                  agentEditorState3={agentEditorState5}
                  setState2={setState13}
                  setTags2={setTags2}
                  tags2={tags2}
                  showDynamicContextSection={showDynamicContextSection}
                  dynamicContextEndpoints={dynamicContextEndpoints}
                  setDynamicContextEndpoints={setDynamicContextEndpoints}
                  isUpdating={isUpdating}
                  isOrgAdmin={isOrgAdmin}
                  agentEditorState4={agentEditorState10}
                  setState3={setState5}
                  agentEditorStateFlag={agentEditorStateFlag}
                  handleTextAreaFieldKeyDown={handleKeyDown}
                />
                {renderSpan()}
                <Column gap="1">
                  <Paragraph
                    px="2"
                    scale="sm"
                    cursor="default"
                    tone="captionGray"
                    weight="semibold"
                  >
                    <Trans id="TFf1iY" /* Chat experience */ />
                  </Paragraph>
                  {showTemporaryChatSection
                    ? agentEditorRenderers({
                        sectionCode: "temporary-chat",
                        title: _({
                          id: "Sng7u2" /* Temporary chat */,
                        }),
                        indicator: () => {
                          if (enabled7)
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
                            enabled={enabled7}
                            setEnabled={setEnabled7}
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
                        <GrowingTextArea
                          ref={agentEditorStateRef}
                          data-element-id="ai-characters-welcome-message-input"
                          disabled={agentEditorStateFlag || isUpdating}
                          scale="roomy"
                          layout="animated"
                          line="gray"
                          focusLine="blueRing"
                          rounded="md"
                          fill="zincDark"
                          block
                          focusLineDark="blue"
                          rows={3}
                          placeholder={_({
                            id: "C9r-t2" /* Hello, I'm a life coach. How can I help you today? */,
                          })}
                          value={agentEditorStateValue}
                          onChange={(event) => setValue(event.target.value)}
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
                      if (agentEditorState11?.length > 0)
                        return renderSpan2(agentEditorState11.length);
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
                          agentEditorStateFlag={agentEditorStateFlag}
                          isUpdating={isUpdating}
                          setState6={setState6}
                          agentEditorState={agentEditorState11}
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
                      agentEditorStateFlag={agentEditorStateFlag}
                      agentEditorStateFlag2={agentEditorStateFlag4}
                      instanceBaseURL={instanceBaseURL}
                      isOrgAdmin={isOrgAdmin}
                      isUpdating={isUpdating}
                      limits={limits}
                      orgUserGroups={orgUserGroups}
                      setFlag4={setFlag4}
                      setLimits={setLimits}
                      setState10={setState10}
                      setState8={setState8}
                      setState9={setState9}
                      showUsageLimits={showUsageLimits}
                      showUserTags={showUserTags}
                      agentEditorState={agentEditorState2}
                      agentEditorState2={agentEditorState13}
                      agentEditorState3={agentEditorState14}
                    />
                  </>
                ) : null}
              </Column>
            </Stack>
          </ResponsiveGrid>
        </ContainerBox>
      </Box>
    </Stack>
  );
}
