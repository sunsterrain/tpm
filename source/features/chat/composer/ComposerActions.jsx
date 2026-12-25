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
import { PencilLineIcon } from "../../../shared/icons/PencilLineIcon.jsx";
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
    isVoiceInputOpen,
    setIsVoiceInputOpen,
    openEditorClicked,
    setOpenEditorClicked,
    shouldShowDraftEditorButton,
    openDraftEditor,
    uploadDocumentButtonRef,
    promptLibraryButtonRef,
    setIsPromptLibraryOpen,
    characterListButtonRef,
    setIsCharacterListOpen,
    setIsOutputSettingsOpen,
    hasOutputSettings,
  } = useComposerTools();
  const { setIsOutputSettingsDialogOpen } = useChatPanels();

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
          <button
            data-element-id="chat-input-agents-button"
            ref={characterListButtonRef}
            aria-label={i18n._({
              id: "5QB-9J" /* Open AI agents */,
            })}
            data-tooltip-content={i18n._({
              id: "5QB-9J" /* Open AI agents */,
            })}
            data-tooltip-id="global"
            onClick={() => {
              trackVercelEvent("pinned-input-actions", {
                type: "ai-characters",
              });
              setIsCharacterListOpen((wasOpen) => !wasOpen);
            }}
            className={composerActionButtonClasses.default}
          >
            <ChatbotIcon className="w-5 h-5" />
            <ScreenReaderText>
              <Trans id="uHkL3b" /* AI Agents */ />
            </ScreenReaderText>
          </button>
        ) : null}
        {editingIndex === -1 &&
        isChatFeatureEnabled("promptLibrary", chatFeatures) &&
        !hiddenInputActions.includes("open-prompt-library") ? (
          <button
            data-element-id="chat-input-prompt-library-button"
            ref={promptLibraryButtonRef}
            aria-label={i18n._({
              id: "YlMBWw" /* Open prompt library */,
            })}
            data-tooltip-content={i18n._({
              id: "YlMBWw" /* Open prompt library */,
            })}
            data-tooltip-id="global"
            onClick={() => {
              setIsPromptLibraryOpen((wasOpen) => !wasOpen);
              trackVercelEvent("pinned-input-actions", {
                type: "prompt-library",
              });
            }}
            className={composerActionButtonClasses.default}
          >
            <BookmarkBookIcon className="w-5 h-5" />
            <ScreenReaderText>
              <Trans id="MqJtNb" /* Prompt Library */ />
            </ScreenReaderText>
          </button>
        ) : null}
        {editingIndex === -1 &&
        isChatFeatureEnabled("outputSettings", chatFeatures) &&
        !hiddenInputActions.includes("open-output-settings") ? (
          <button
            data-element-id="chat-input-output-settings-button"
            aria-label={i18n._({
              id: "C1eqRN" /* Open style & instructions */,
            })}
            data-tooltip-content={i18n._({
              id: "C1eqRN" /* Open style & instructions */,
            })}
            data-tooltip-id="global"
            onClick={() => {
              setIsOutputSettingsDialogOpen(true);
              trackVercelEvent("pinned-input-actions", {
                type: "output-settings",
              });
            }}
            className={composerActionButtonClasses.default}
          >
            <Text position="relative">
              <MagicWandIcon className="w-5 h-5" />
              <ScreenReaderText>
                <Trans id="WKm6XW" /* Style & Instructions */ />
              </ScreenReaderText>
              {hasOutputSettings ? <ComposerAlertDot /> : null}
            </Text>
          </button>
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
            onTrack={() => {
              trackVercelEvent("pinned-input-actions", {
                type: "upload-files",
              });
            }}
          />
        ) : null}
        {isChatFeatureEnabled("voiceInput", chatFeatures) ? (
          <VoiceInputButton
            onCompleted={(event, options) => {
              if (!isSendWaitingRef.current && (event = (draftContent || "") + event)) {
                if (!voiceAutoSend || loading || options?.preventAutoSend) {
                  handleMessageContentUpdate(event);
                  setTimeout(() => {
                    if (textInputRef.current) {
                      focusTextInput(true);
                      textInputRef.current.setSelectionRange(event.length, event.length, "forward");
                    }
                  }, 300);
                } else {
                  if (!ensureReadyToSend()) return;
                  appendReplyAndSubmit(event);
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
            setOpen={setIsVoiceInputOpen}
            open={isVoiceInputOpen}
            shortcut={renderShortcut("openVoiceInput")}
            onTrack={() => {
              trackVercelEvent("pinned-input-actions", {
                type: "voice-input",
              });
            }}
          />
        ) : null}
        {editingIndex === -1 && canUseOwnKeys && !hiddenInputActions.includes("toggle-kb") ? (
          <div>
            <ToggleKbButton
              enableKB={enableKB}
              setEnableKB={setKnowledgeBaseEnabled}
              onTrack={() => {
                trackVercelEvent("pinned-input-actions", {
                  type: "toggle-kb",
                });
              }}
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
              onTrack={() => {
                trackVercelEvent("pinned-input-actions", {
                  type: "toggle-thinking",
                });
              }}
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
              onTrack={() => {
                trackVercelEvent("pinned-input-actions", {
                  type: "toggle-background-mode",
                });
              }}
            />
          </div>
        ) : null}
        {shouldShowDraftEditorButton ||
        (editingIndex === -1 && !hiddenInputActions.includes("open-editor")) ? (
          <button
            data-element-id="chat-input-open-editor-button"
            type="button"
            aria-label={i18n._({
              id: "-2KIdc" /* Open Editor */,
            })}
            data-tooltip-content={
              shouldShowDraftEditorButton
                ? undefined
                : i18n._({
                    id: "-2KIdc" /* Open Editor */,
                  })
            }
            data-tooltip-id={shouldShowDraftEditorButton ? undefined : "global"}
            onClick={() => {
              openDraftEditor();
              setOpenEditorClicked(true);
              trackVercelEvent("pinned-input-actions", {
                type: "open-editor",
              });
            }}
            className={joinClassNames(
              composerActionButtonClasses.default,
              shouldShowDraftEditorButton
                ? "!w-auto px-2 bg-white/70 ring-1 ring-inset ring-slate-900/10 dark:bg-white/5 dark:ring-white/15"
                : "",
            )}
          >
            <PencilLineIcon className="w-5 h-5 shrink-0" />
            {shouldShowDraftEditorButton ? (
              <Text
                scale="sm"
                nowrap
                className={joinClassNames(openEditorClicked ? "" : "animate-activity-text")}
              >
                <Trans id="-2KIdc" /* Open Editor */ />
              </Text>
            ) : null}
          </button>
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
