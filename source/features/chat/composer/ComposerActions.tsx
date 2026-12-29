import type { ComponentProps } from "react";

import { GrowingLabelRow } from "../../../shared/ui/layout/GrowingLabelRow.tsx";

import { ComposerActionButton } from "./ComposerActionButton.tsx";
import { OpenEditorButton } from "./OpenEditorButton.tsx";
import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useComposerTools,
  useChatPanels,
} from "./context/composerContexts.ts";
import { ChatbotIcon } from "../../../shared/icons/ChatbotIcon.tsx";
import { MessageCostEstimate } from "../conversation/MessageCostEstimate.tsx";
import { MagicWandIcon } from "../../../shared/icons/MagicWandIcon.tsx";
import { BookmarkBookIcon } from "../../../shared/icons/BookmarkBookIcon.tsx";
import { UploadDocumentButtonView } from "../../attachments/UploadDocumentButtonView.tsx";
import { trackPinnedAction } from "./actions/trackPinnedAction.ts";
import { isWideViewport } from "../../../shared/utils/browser.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { ToggleKbButton } from "./ToggleKbButton.tsx";
import { ThinkingEffortButton } from "../../models/ThinkingEffortButton.tsx";
import { BackgroundModeButton } from "../../models/BackgroundModeButton.tsx";

import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { ComposerSearchMenuButton } from "./actions/ComposerSearchMenuButton.tsx";
import { ComposerVoiceInput } from "./actions/ComposerVoiceInput.tsx";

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
    <ComposerActionsRow inert={inert}>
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
            label={i18n._("Open AI agents")}
            onClick={() => {
              trackPinnedAction("ai-characters");
              dialogs.agentList.setOpen((wasOpen: boolean) => !wasOpen);
            }}
          >
            <ChatbotIcon className="w-5 h-5" />
            <ScreenReaderText>
              <Trans id="AI Agents" />
            </ScreenReaderText>
          </ComposerActionButton>
        ) : null}
        {editingIndex === -1 &&
        isChatFeatureEnabled("promptLibrary", chatFeatures) &&
        !hiddenInputActions.includes("open-prompt-library") ? (
          <ComposerActionButton
            elementID="chat-input-prompt-library-button"
            ref={promptLibraryButtonRef}
            label={i18n._("Open prompt library")}
            onClick={() => {
              dialogs.promptLibrary.setOpen((wasOpen: boolean) => !wasOpen);
              trackPinnedAction("prompt-library");
            }}
          >
            <BookmarkBookIcon className="w-5 h-5" />
            <ScreenReaderText>
              <Trans id="Prompt Library" />
            </ScreenReaderText>
          </ComposerActionButton>
        ) : null}
        {editingIndex === -1 &&
        isChatFeatureEnabled("outputSettings", chatFeatures) &&
        !hiddenInputActions.includes("open-output-settings") ? (
          <ComposerActionButton
            elementID="chat-input-output-settings-button"
            label={i18n._("Open style & instructions")}
            onClick={() => {
              dialogs.outputSettings.setOpen(true);
              trackPinnedAction("output-settings");
            }}
          >
            <span className="relative">
              <MagicWandIcon className="w-5 h-5" />
              <ScreenReaderText>
                <Trans id={"Style & Instructions"} />
              </ScreenReaderText>
              {hasOutputSettings ? (
                <span className="h-2 w-2 rounded-full absolute inline-block bg-orange-500 bottom-[0.9px] -end-[0.8px]" />
              ) : null}
            </span>
          </ComposerActionButton>
        ) : null}
        {isChatFeatureEnabled("uploadDocument", chatFeatures) ? (
          <UploadDocumentButtonView
            ref={uploadDocumentButtonRef}
            onAttachmentsParsed={addDraftAttachments}
            look="composer"
            isHidden={
              hiddenInputActions.includes("upload-files") &&
              !(editingIndex !== -1 && messages[editingIndex]?.role === "user")
            }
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
    </ComposerActionsRow>
  );
}

function OpenAiAgentsSection(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-start gap-1 w-full overflow-x-auto pe-6 md:w-fit flex-nowrap no-scrollbar sm:pe-0"
      {...props}
    />
  );
}

function ComposerActionsRow({
  inert,
  ...props
}: Omit<ComponentProps<"div">, "inert"> & { inert: boolean }) {
  return (
    <GrowingLabelRow
      inert={inert}
      className={inert ? "opacity-50 grayscale" : "scroll-indicator-gradient"}
      {...props}
    />
  );
}
