import { ComposerActionButton } from "./ComposerActionButton.jsx";
import { OpenEditorButton } from "./OpenEditorButton.jsx";
import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useComposerTools,
  useChatPanels,
} from "./context/composerContexts.ts";
import { ChatbotIcon } from "../../../shared/icons/ChatbotIcon.jsx";
import { composerActionButtonClasses } from "./composerActionButtonClasses.ts";
import { MessageCostEstimate } from "../conversation/MessageCostEstimate.jsx";
import { MagicWandIcon } from "../../../shared/icons/MagicWandIcon.jsx";
import { BookmarkBookIcon } from "../../../shared/icons/BookmarkBookIcon.jsx";
import { UploadDocumentButtonView } from "../../attachments/UploadDocumentButtonView.jsx";
import { trackPinnedAction } from "./actions/trackPinnedAction.ts";
import { isWideViewport } from "../../../shared/utils/browser.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { ToggleKbButton } from "./ToggleKbButton.jsx";
import { ThinkingEffortButton } from "../../models/ThinkingEffortButton.jsx";
import { BackgroundModeButton } from "../../models/BackgroundModeButton.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { GrowingLabelRow } from "../../../shared/ui/layout/GrowingLabelRow.jsx";
import { ComposerAlertDot, OpenAiAgentsSection } from "./ComposerActionsElements.jsx";
import { ComposerSearchMenuButton } from "./actions/ComposerSearchMenuButton.jsx";
import { ComposerVoiceInput } from "./actions/ComposerVoiceInput.jsx";

export function ComposerActions() {
  const chatSettings = useWorkspaceOptions();
  const { allowToShowCostEstimation, chatFeatures } = chatSettings;
  const { messages, loading } = useChatSession();
  const modelSelection = useComposerModel();
  const { modelInfo, fallbackModel, modelParameters } = modelSelection;
  const draft = useComposerDraft();
  const { draftContent, editingIndex, addDraftAttachments, inert, showEstimatedCost } = draft;
  const actionSettings = useComposerTools();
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
  } = actionSettings;
  const { dialogs } = useChatPanels();

  return (
    <GrowingLabelRow
      inert={inert}
      className={joinClassNames(inert ? "opacity-50 grayscale" : "scroll-indicator-gradient")}
    >
      <OpenAiAgentsSection>
        {editingIndex === -1 ? (
          <ComposerSearchMenuButton
            setIsOutputSettingsOpen={setIsOutputSettingsOpen}
            chatSettings={chatSettings}
            modelSelection={modelSelection}
          />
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
          <ComposerVoiceInput
            loading={loading}
            hiddenInputActions={hiddenInputActions}
            dialogs={dialogs}
            draft={draft}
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
