import { ComposerActionButton } from "./ComposerActionButton.jsx";
import { OpenEditorButton } from "./OpenEditorButton.jsx";
import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useComposerTools,
  useChatPanels,
} from "./context/composerContexts.js";
import { ChatbotIcon } from "../../../shared/icons/ChatbotIcon.jsx";
import { SearchShortcutButton } from "../search/SearchShortcutButton.jsx";
import { composerActionButtonClasses } from "./composerActionButtonClasses.js";
import { MessageCostEstimate } from "../conversation/MessageCostEstimate.jsx";
import { MagicWandIcon } from "../../../shared/icons/MagicWandIcon.jsx";
import { BookmarkBookIcon } from "../../../shared/icons/BookmarkBookIcon.jsx";
import { PlusIcon } from "../../../shared/icons/PlusIcon.jsx";
import { UploadDocumentButtonView } from "../../attachments/UploadDocumentButtonView.jsx";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import { isWideViewport } from "../../../shared/utils/browser.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { VoiceInputButton } from "./VoiceInputButton.jsx";
import { ToggleKbButton } from "./ToggleKbButton.jsx";
import { ThinkingEffortButton } from "../../models/ThinkingEffortButton.jsx";
import { BackgroundModeButton } from "../../models/BackgroundModeButton.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { GrowingLabelRow } from "../../../shared/ui/layout/GrowingLabelRow.jsx";
import { ComposerAlertDot, OpenAiAgentsSection } from "./ComposerActionsElements.jsx";

const trackPinnedAction = (type) => trackVercelEvent("pinned-input-actions", { type });

export function ComposerActions() {
  const {
    allowChangeModel,
    allowToShowCostEstimation,
    chatFeatures,
    orgForcedCharacter,
    orgModelSettings,
    orgPrompts,
    systemCharacters,
    systemModels,
    canUseCommunityPrompts,
  } = useWorkspaceOptions();
  const { messages, loading } = useChatSession();
  const {
    fallbackCharacter,
    modelInfo,
    fallbackModel,
    modelParameters,
    selectModel,
    handleComposerSelection,
  } = useComposerModel();
  const {
    draftContent,
    handleMessageContentUpdate,
    editingIndex,
    addDraftAttachments,
    appendReplyAndSubmit,
    isSendWaitingRef,
    ensureReadyToSend,
    textInputRef,
    focusTextInput,
    renderShortcut,
    voiceAutoSend,
    inert,
    showEstimatedCost,
  } = useComposerDraft();
  const {
    hiddenInputActions,
    enableBackgroundMode,
    setEnableBackgroundMode,
    enableKB,
    setKnowledgeBaseEnabled,
    canUseOwnKeys,
    canToggleThinking,
    supportedReasoningEfforts,
    activeThinkingOptions,
    updateThinkingOptions,
    openEditorClicked,
    setOpenEditorClicked,
    shouldShowDraftEditorButton,
    openDraftEditor,
    uploadDocumentButtonRef,
    promptLibraryButtonRef,
    characterListButtonRef,
    setIsOutputSettingsOpen,
    hasOutputSettings,
  } = useComposerTools();
  const { dialogs } = useChatPanels();

  return (
    <GrowingLabelRow
      inert={inert}
      className={joinClassNames(inert ? "opacity-50 grayscale" : "scroll-indicator-gradient")}
    >
      <OpenAiAgentsSection>
        {editingIndex === -1 ? (
          <SearchShortcutButton
            className={composerActionButtonClasses.default}
            canUseCommunityPrompts={canUseCommunityPrompts}
            onSelected={handleComposerSelection}
            controlled={true}
            setOpen={setIsOutputSettingsOpen}
            systemCharacters={systemCharacters}
            orgPrompts={orgPrompts}
            modelEnabledMap={orgModelSettings}
            systemModels={systemModels}
            setModel={selectModel}
            showPromptsLibrary={isChatFeatureEnabled("promptLibrary", chatFeatures)}
            showCharacters={
              isChatFeatureEnabled("pickCharacters", chatFeatures) && !orgForcedCharacter
            }
            allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel}
          >
            <PlusIcon className="w-5 h-5 shrink-0" />
          </SearchShortcutButton>
        ) : null}
        {editingIndex === -1 &&
        isChatFeatureEnabled("pickCharacters", chatFeatures) &&
        !hiddenInputActions.includes("open-ai-characters") ? (
          <ComposerActionButton
            elementID="chat-input-agents-button"
            ref={characterListButtonRef}
            label={i18n._({
              id: "5QB-9J" /* Open AI agents */,
            })}
            onClick={() => {
              trackPinnedAction("ai-characters");
              dialogs.agentList.setOpen((wasOpen) => !wasOpen);
            }}
          >
            <ChatbotIcon className="w-5 h-5" />
            <ScreenReaderText>
              <Trans id="uHkL3b" /* AI Agents */ />
            </ScreenReaderText>
          </ComposerActionButton>
        ) : null}
        {editingIndex === -1 &&
        isChatFeatureEnabled("promptLibrary", chatFeatures) &&
        !hiddenInputActions.includes("open-prompt-library") ? (
          <ComposerActionButton
            elementID="chat-input-prompt-library-button"
            ref={promptLibraryButtonRef}
            label={i18n._({
              id: "YlMBWw" /* Open prompt library */,
            })}
            onClick={() => {
              dialogs.promptLibrary.setOpen((wasOpen) => !wasOpen);
              trackPinnedAction("prompt-library");
            }}
          >
            <BookmarkBookIcon className="w-5 h-5" />
            <ScreenReaderText>
              <Trans id="MqJtNb" /* Prompt Library */ />
            </ScreenReaderText>
          </ComposerActionButton>
        ) : null}
        {editingIndex === -1 &&
        isChatFeatureEnabled("outputSettings", chatFeatures) &&
        !hiddenInputActions.includes("open-output-settings") ? (
          <ComposerActionButton
            elementID="chat-input-output-settings-button"
            label={i18n._({
              id: "C1eqRN" /* Open style & instructions */,
            })}
            onClick={() => {
              dialogs.outputSettings.setOpen(true);
              trackPinnedAction("output-settings");
            }}
          >
            <Text position="relative">
              <MagicWandIcon className="w-5 h-5" />
              <ScreenReaderText>
                <Trans id="WKm6XW" /* Style & Instructions */ />
              </ScreenReaderText>
              {hasOutputSettings ? <ComposerAlertDot /> : null}
            </Text>
          </ComposerActionButton>
        ) : null}
        {isChatFeatureEnabled("uploadDocument", chatFeatures) ? (
          <UploadDocumentButtonView
            ref={uploadDocumentButtonRef}
            onAttachmentsParsed={addDraftAttachments}
            className={joinClassNames(
              editingIndex !== -1 && messages[editingIndex]?.role === "user"
                ? null
                : hiddenInputActions.includes("upload-files")
                  ? "hidden"
                  : null,
              composerActionButtonClasses.default,
            )}
            onTrack={() => trackPinnedAction("upload-files")}
          />
        ) : null}
        {isChatFeatureEnabled("voiceInput", chatFeatures) ? (
          <VoiceInputButton
            onCompleted={(transcript, options) => {
              const text = (draftContent || "") + transcript;
              if (!isSendWaitingRef.current && text) {
                if (!voiceAutoSend || loading || options?.preventAutoSend) {
                  handleMessageContentUpdate(text);
                  setTimeout(() => {
                    if (textInputRef.current) {
                      focusTextInput(true);
                      textInputRef.current.setSelectionRange(text.length, text.length, "forward");
                    }
                  }, 300);
                } else {
                  if (!ensureReadyToSend()) return;
                  appendReplyAndSubmit(text);
                }
              }
            }}
            className={joinClassNames(
              editingIndex !== -1
                ? "hidden sm:flex"
                : hiddenInputActions.includes("voice-input")
                  ? "hidden"
                  : null,
              composerActionButtonClasses.default,
            )}
            setOpen={dialogs.voiceInput.setOpen}
            open={dialogs.voiceInput.isOpen}
            shortcut={renderShortcut("openVoiceInput")}
            onTrack={() => trackPinnedAction("voice-input")}
          />
        ) : null}
        {editingIndex === -1 && canUseOwnKeys && !hiddenInputActions.includes("toggle-kb") ? (
          <div>
            <ToggleKbButton
              enableKB={enableKB}
              setEnableKB={setKnowledgeBaseEnabled}
              onTrack={() => trackPinnedAction("toggle-kb")}
            />
          </div>
        ) : null}
        {editingIndex === -1 &&
        !hiddenInputActions.includes("toggle-thinking") &&
        canToggleThinking ? (
          <div>
            <ThinkingEffortButton
              thinkingOptions={{
                enabled: activeThinkingOptions?.enabled || false,
                reasoningEffort: modelParameters.reasoningEffort,
              }}
              supportedReasoningEfforts={supportedReasoningEfforts}
              onUpdateThinkingOptions={updateThinkingOptions}
              onTrack={() => trackPinnedAction("toggle-thinking")}
            />
          </div>
        ) : null}
        {editingIndex === -1 &&
        modelInfo?.backgroundSupported &&
        isChatFeatureEnabled("showBackgroundMode", chatFeatures) &&
        !hiddenInputActions.includes("toggle-background-mode") ? (
          <div>
            <BackgroundModeButton
              enableBackgroundMode={enableBackgroundMode}
              setEnableBackgroundMode={setEnableBackgroundMode}
              onTrack={() => trackPinnedAction("toggle-background-mode")}
            />
          </div>
        ) : null}
        {shouldShowDraftEditorButton ||
        (editingIndex === -1 && !hiddenInputActions.includes("open-editor")) ? (
          <OpenEditorButton
            showsLabel={shouldShowDraftEditorButton}
            isHighlighted={!openEditorClicked}
            onClick={() => {
              openDraftEditor();
              setOpenEditorClicked(true);
              trackPinnedAction("open-editor");
            }}
          />
        ) : null}
      </OpenAiAgentsSection>
      {draftContent.length && isWideViewport() ? (
        <MessageCostEstimate
          content={draftContent}
          model={fallbackModel}
          showEstimatedCost={
            isChatFeatureEnabled("showChatInfo", chatFeatures) &&
            allowToShowCostEstimation &&
            showEstimatedCost
          }
          modelInfo={modelInfo}
        />
      ) : null}
    </GrowingLabelRow>
  );
}
