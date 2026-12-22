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
import { UserIcon, PlusIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import "../plugins/PluginIcon.jsx";
import "../agents/DynamicContextEndpointEditor.jsx";
import "../icons/ReactIconsStrokePack.jsx";
import "../state/ApplicationConstants.jsx";
import "../ChatStorage.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import "../chat/ChatRuntimeContext.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import "../ChatUtilities.jsx";
import "../ModelResponse.jsx";
import { Trans } from "@lingui/react";
import "react-hot-toast";
import ReactTextareaAutosizeReactTextareaAutosize from "react-textarea-autosize";
import "react";
import "./MagicWandIcon.jsx";
import "@headlessui/react";
import "@headlessui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "./SettingsCharacterSpeechSourceSelectView.jsx";
import "./AdminLimitsAssignedLimitItemView.jsx";
import "./AgentsWidgetDirectUrlLinkView.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import "../components/common/SpacedDisclosure.jsx";
import { GrayCaptionBlock } from "../components/common/GrayCaptionBlock.jsx";
import "../components/common/StartBorderedBlock.jsx";
import { Button } from "../components/ui/Button.jsx";
import "../components/common/BorderedSelect.jsx";
import "./AgentEditorHandlers/agentEditorHandler.jsx";
import "./AgentEditorHandlers/agentEditorHandler2.jsx";
import "./AgentEditorHandlers/agentEditorHandler3.jsx";
import "./AgentEditorSections/AgentsEditorAutoFillModelButton.jsx";
import "./AgentEditorSections/AgentsEditorAssignModelCheckbox.jsx";
import { AgentEditorStack } from "./AgentEditorSections/AgentEditorStack.jsx";
import { AgentsEditorConversationStarterInput } from "./AgentEditorSections/AgentsEditorConversationStarterInput.jsx";
import "./AgentEditorSections/AgentsEditorVisibilitySelect.jsx";
import { AgentEditorStack2 } from "./AgentEditorSections/AgentEditorStack2.jsx";
import { runAgentEditorComponent } from "./AgentEditorHooks/runAgentEditorComponent.jsx";
import { useAgentEditorHandleKeyDown } from "./AgentEditorHooks/useAgentEditorHandleKeyDown.jsx";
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
    callback3,
    callback4,
    callback5,
    callback8,
    callback9,
    dynamicContextEndpoints,
    enabled,
    enabled2,
    enabled3,
    enabled4,
    enabled5,
    enabled6,
    enabled7,
    flag,
    flag2,
    flag3,
    flag4,
    handleKeyDown,
    inputRef,
    isMissing,
    items2,
    limits,
    mapped,
    modelParameters,
    ref,
    setDynamicContextEndpoints,
    setEnabled,
    setEnabled2,
    setEnabled3,
    setEnabled4,
    setEnabled5,
    setEnabled6,
    setEnabled7,
    setFlag2,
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
    setValue2,
    speechSettings,
    state,
    state10,
    state11,
    state12,
    state13,
    state14,
    state2,
    state3,
    state4,
    state5,
    state6,
    state7,
    state8,
    state9,
    tags,
    tags2,
    textareaRef,
    value2,
    value3,
    value4,
    value8,
  } = useAgentEditorHandleKeyDown({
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
  let callback10 = () => (
    <span className="bg-gray-100 dark:bg-zinc-700 w-full h-px mb-2.5" />
  );
  let callback11 = (value) => (
    <span className="ms-1 sm:ms-2 inline-flex items-center rounded-md bg-gray-500/10 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
      {value}
    </span>
  );
  const { Component2, callback12 } = runAgentEditorComponent({
    setState12,
    state12,
  });
  return (
    <Stack fullHeight>
      {showPreview ? (
        <Stack layout="row" justify="center" mb="4">
          <button
            data-element-id="agents-editor-preview-button"
            className="w-full border border-gray-200 rounded-xl overflow-hidden shadow-sm p-4 text-start flex items-start justify-start flex-col dark:border-gray-600"
          >
            <Stack
              textSize="lg"
              weight="semibold"
              mb="2"
              layout="row"
              align="center"
              justify="center"
              spaceX="2"
              className="leading-6"
            >
              <UserIcon className="w-4 h-4" />
              <span>
                {state ||
                  _({
                    id: "abiI8L",
                  })}
              </span>
            </Stack>
            <GrayCaptionBlock>
              {state3 ||
                _({
                  id: "BS31Ou",
                })}
            </GrayCaptionBlock>
          </button>
        </Stack>
      ) : null}
      <div
        className={joinClassNames(
          editorClassName || "overflow-y-auto",
          "h-full bg-white dark:bg-transparent",
        )}
      >
        <AgentHeader
          editorHeaderClassName={editorHeaderClassName}
          H={state2}
          F={state}
          D={_}
          ty={setState14}
          tj={state14}
          B={isMissing}
          showUpdateHistory={showUpdateHistory}
          historyVersions={historyVersions}
          onSelectHistoryVersion={onSelectHistoryVersion}
          tJ={callback5}
          en={flag}
          isUpdating={isUpdating}
          ec={flag2}
          tP={flag4}
          tq={callback4}
          t2={callback8}
        />
        <Stack container>
          <div className="grid @[700px]:grid-cols-2 @[700px]:divide-y-0 @[700px]:divide-x flex-1 dark:divide-zinc-700 divide-y divide-x-0 h-auto sm:h-full pt-16 sm:pt-0">
            <AgentIdentity
              se={callback12}
              inputRef={inputRef}
              D={_}
              tZ={handleKeyDown}
              F={state}
              U={setState}
              en={flag}
              isUpdating={isUpdating}
              t6={callback9}
              Q={state3}
              W={setState3}
              tags={tags}
              setTags={setTags}
              t4={mapped}
              H={state2}
              ec={flag2}
              tS={flag3}
              tC={setFlag3}
              V={setState2}
              eu={setFlag2}
              uploadAvatarAsPublic={uploadAvatarAsPublic}
              textareaRef={textareaRef}
              Y={state4}
              t3={callback11}
              showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
              K={setState4}
              isOrgAdmin={isOrgAdmin}
              enabled={enabled}
              setEnabled={setEnabled}
            />
            <Stack as="section" fullHeight py="3">
              <Stack className="m-3" layout="column" gap="3">
                {showModelSection ? (
                  <ReactJsxRuntime.Fragment>
                    <AgentEditorStack
                      _={_}
                      allowSettingModelParameters={allowSettingModelParameters}
                      callback11={callback11}
                      callback12={callback12}
                      enabled2={enabled2}
                      enabled5={enabled5}
                      items2={items2}
                      modelParameters={modelParameters}
                      setEnabled2={setEnabled2}
                      setEnabled5={setEnabled5}
                      setModelParameters={setModelParameters}
                      setState11={setState11}
                      state11={state11}
                    />
                    {callback10()}
                  </ReactJsxRuntime.Fragment>
                ) : null}
                <AgentsEditorAssignPluginsCheckbox
                  se={callback12}
                  D={_}
                  enabled3={enabled3}
                  t3={callback11}
                  eN={state12}
                  setEnabled3={setEnabled3}
                  ew={setState12}
                  eC={value3}
                  allPlugins={allPlugins}
                  t9={Component2}
                  eQ={value4}
                  enabled4={enabled4}
                  speechSettings={speechSettings}
                  setEnabled4={setEnabled4}
                  isOrgAdmin={isOrgAdmin}
                  setSpeechSettings={setSpeechSettings}
                />
                {callback10()}
                <AgentMemory
                  showMemorySection={showMemorySection}
                  se={callback12}
                  D={_}
                  enabled6={enabled6}
                  t3={callback11}
                  setEnabled6={setEnabled6}
                  showMemoryDisabledWarning={showMemoryDisabledWarning}
                  tW={value8}
                  es={state7}
                  showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
                  eb={state11}
                  enabled2={enabled2}
                  shouldSyncTrainingFiles={shouldSyncTrainingFiles}
                  t1={amount}
                  ei={setState7}
                  tG={callback3}
                  knowledgeBaseTags={knowledgeBaseTags}
                  showKnowledgeBaseSection={showKnowledgeBaseSection}
                  tg={state13}
                  tf={setState13}
                  setTags2={setTags2}
                  tags2={tags2}
                  showDynamicContextSection={showDynamicContextSection}
                  dynamicContextEndpoints={dynamicContextEndpoints}
                  setDynamicContextEndpoints={setDynamicContextEndpoints}
                  isUpdating={isUpdating}
                  isOrgAdmin={isOrgAdmin}
                  J={state5}
                  Z={setState5}
                  en={flag}
                  tZ={handleKeyDown}
                />
                {callback10()}
                <Stack layout="column" gap="1">
                  <Text
                    as="p"
                    px="2"
                    scale="sm"
                    className="cursor-default"
                    tone="captionGray"
                    weight="semibold"
                  >
                    <Trans id="TFf1iY" />
                  </Text>
                  {showTemporaryChatSection
                    ? callback12({
                        sectionCode: "temporary-chat",
                        title: _({
                          id: "Sng7u2",
                        }),
                        indicator: () => {
                          if (enabled7)
                            return callback11(
                              _({
                                id: "RxzN1M",
                              }),
                            );
                        },
                        children: (
                          <LabeledToggleSwitch
                            data-element-id="agents-editor-temporary-chat-checkbox"
                            className="text-gray-200"
                            label={_({
                              id: "nvFwrl",
                            })}
                            description={_({
                              id: "7BpEuY",
                            })}
                            enabled={enabled7}
                            setEnabled={setEnabled7}
                          />
                        ),
                      })
                    : null}
                  {callback12({
                    sectionCode: "welcome-message",
                    title: _({
                      id: "_IAPcI",
                    }),
                    autoFocusedRef: ref,
                    indicator: () => {
                      if (value2?.length > 0)
                        return callback11(
                          _({
                            id: "0s2GxV",
                            values: {
                              welcomeMessageLength: value2.length,
                            },
                          }),
                        );
                    },
                    children: (
                      <Stack space="2">
                        <Stack
                          layout="row"
                          align="center"
                          justify="between"
                          gap="3"
                        >
                          <GrayCaptionBlock>
                            <Trans id="jherDw" />
                          </GrayCaptionBlock>
                          {callback9("welcome-message")}
                        </Stack>
                        <ReactTextareaAutosizeReactTextareaAutosize
                          ref={ref}
                          data-element-id="ai-characters-welcome-message-input"
                          disabled={flag || isUpdating}
                          className="block w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
                          rows={3}
                          placeholder={_({
                            id: "C9r-t2",
                          })}
                          value={value2}
                          onChange={(event) => setValue2(event.target.value)}
                          onKeyDown={handleKeyDown}
                        />
                      </Stack>
                    ),
                  })}
                  {callback12({
                    sectionCode: "conversation-starters",
                    title: _({
                      id: "sogJwa",
                    }),
                    indicator: () => {
                      if (state6?.length > 0) return callback11(state6.length);
                    },
                    dataElementId: "ai-characters-conversation-starters",
                    children: (
                      <ReactJsxRuntime.Fragment>
                        <GrayCaptionBlock>
                          <Trans id="yAyOUJ" />
                        </GrayCaptionBlock>
                        <Stack space="4">
                          {state6.map((item, index) => (
                            <AgentsEditorConversationStarterInput
                              key={item.id}
                              _={_}
                              flag={flag}
                              index={index}
                              isUpdating={isUpdating}
                              item={item}
                              setState6={setState6}
                            />
                          ))}
                          <Button
                            data-element-id="agents-editor-conversation-starter-add-button"
                            onClick={() => {
                              setState6((previousState6) => [
                                ...previousState6,
                                {
                                  id: uuidv4(),
                                  text: "",
                                },
                              ]);
                            }}
                            className="text-blue-500"
                            weight="semibold"
                            layout="rowCenter"
                            gap="1"
                            extraClassName="hover:underline"
                          >
                            <PlusIcon className="w-4 h-4" />
                            <span>
                              <Trans id="-7MTQz" />
                            </span>
                          </Button>
                        </Stack>
                      </ReactJsxRuntime.Fragment>
                    ),
                  })}
                </Stack>
                {showUserTags ||
                showUsageLimits ||
                (character?.id && instanceBaseURL) ||
                historyVersions?.length > 0 ? (
                  <ReactJsxRuntime.Fragment>
                    {callback10()}
                    <AgentEditorStack2
                      _={_}
                      callback11={callback11}
                      callback12={callback12}
                      character={character}
                      flag={flag}
                      flag4={flag4}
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
                      state10={state10}
                      state8={state8}
                      state9={state9}
                    />
                  </ReactJsxRuntime.Fragment>
                ) : null}
              </Stack>
            </Stack>
          </div>
        </Stack>
      </div>
    </Stack>
  );
}
