import { ChatbotIcon } from "../../../shared/icons/ChatbotIcon.jsx";
import { SearchShortcutButton } from "../search/SearchShortcutButton.jsx";
import { composerActionButtonClasses } from "./composerActionButtonClasses.js";
import { MessageCostEstimate } from "../conversation/MessageCostEstimate.jsx";
import {
  PencilLineIcon,
  MagicWandIcon,
  BookmarkBookIcon,
  PlusIcon,
} from "../../../services/storage/ChatStorage.jsx";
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
import {
  ComposerAlertDot,
  OpenAiAgentsSection,
} from "./ComposerActionsElements.jsx";

export function ComposerActions({
  inert,
  edittingIndex,
  isChatFeatureEnabledResult,
  handleSelected,
  setIsOutputSettingsOpen,
  systemCharacters,
  orgPrompts,
  orgModelSettings,
  systemModels,
  selectModel,
  chatFeatures,
  orgForcedCharacter,
  allowChangeModel,
  fallbackCharacter,
  hiddenInputActions,
  characterListButtonRef,
  setIsCharacterListOpen,
  buttonRef,
  setIsPromptLibraryOpen,
  setIsOpen,
  hasOutputSettings,
  uploadDocumentButtonRef,
  handleAttachmentsParsed,
  messages,
  isSendWaitingRef,
  content,
  voiceAutoSend,
  loading,
  handleMessageContentUpdate,
  textInputRef,
  focusTextInput,
  ensureReadyToSend,
  appendReplyAndSubmit,
  setIsVoiceInputOpen,
  isVoiceInputButtonOpen,
  renderShortcut,
  canUseOwnKeys,
  enableKB,
  setEnableKB,
  canToggleThinking,
  activeThinkingOptions,
  modelParameters,
  supportedReasoningEfforts,
  handleUpdateThinkingOptions,
  modelInfo,
  enableBackgroundMode,
  setEnableBackgroundMode,
  shouldShowDraftEditorButton,
  openEditor,
  setOpenEditorClicked,
  openEditorClicked,
  fallbackModel,
  allowToShowCostEstimation,
  showEstimatedCost,
}) {
  return (
    <GrowingLabelRow
      inert={inert}
      className={joinClassNames(
        inert ? "opacity-50 grayscale" : "scroll-indicator-gradient",
      )}
    >
      <OpenAiAgentsSection>
        {edittingIndex === -1 ? (
          <SearchShortcutButton
            className={composerActionButtonClasses.default}
            canUseCommunityPrompts={isChatFeatureEnabledResult}
            onSelected={handleSelected}
            controlled={true}
            setOpen={setIsOutputSettingsOpen}
            systemCharacters={systemCharacters}
            orgPrompts={orgPrompts}
            modelEnabledMap={orgModelSettings}
            systemModels={systemModels}
            setModel={selectModel}
            showPromptsLibrary={isChatFeatureEnabled(
              "promptLibrary",
              chatFeatures,
            )}
            showCharacters={
              isChatFeatureEnabled("pickCharacters", chatFeatures) &&
              !orgForcedCharacter
            }
            allowChangeModel={
              allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel
            }
          >
            <PlusIcon className="w-5 h-5 shrink-0" />
          </SearchShortcutButton>
        ) : null}
        {edittingIndex === -1 &&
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
        {edittingIndex === -1 &&
        isChatFeatureEnabled("promptLibrary", chatFeatures) &&
        !hiddenInputActions.includes("open-prompt-library") ? (
          <button
            data-element-id="chat-input-prompt-library-button"
            ref={buttonRef}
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
        {edittingIndex === -1 &&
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
              setIsOpen(true);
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
            onAttachmentsParsed={handleAttachmentsParsed}
            className={joinClassNames(
              edittingIndex !== -1 && messages[edittingIndex]?.role === "user"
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
              if (
                !isSendWaitingRef.current &&
                (event = (content || "") + event)
              ) {
                if (!voiceAutoSend || loading || options?.preventAutoSend) {
                  handleMessageContentUpdate(event);
                  setTimeout(() => {
                    if (textInputRef.current) {
                      focusTextInput(true);
                      textInputRef.current.setSelectionRange(
                        event.length,
                        event.length,
                        "forward",
                      );
                    }
                  }, 300);
                } else {
                  if (!ensureReadyToSend()) return;
                  appendReplyAndSubmit(event);
                }
              }
            }}
            className={joinClassNames(
              edittingIndex !== -1
                ? "hidden sm:flex"
                : hiddenInputActions.includes("voice-input")
                  ? "hidden"
                  : null,
              composerActionButtonClasses.default,
            )}
            setOpen={setIsVoiceInputOpen}
            open={isVoiceInputButtonOpen}
            shortcut={renderShortcut("openVoiceInput")}
            onTrack={() => {
              trackVercelEvent("pinned-input-actions", {
                type: "voice-input",
              });
            }}
          />
        ) : null}
        {edittingIndex === -1 &&
        canUseOwnKeys &&
        !hiddenInputActions.includes("toggle-kb") ? (
          <div>
            <ToggleKbButton
              enableKB={enableKB}
              setEnableKB={setEnableKB}
              onTrack={() => {
                trackVercelEvent("pinned-input-actions", {
                  type: "toggle-kb",
                });
              }}
            />
          </div>
        ) : null}
        {edittingIndex === -1 &&
        !hiddenInputActions.includes("toggle-thinking") &&
        canToggleThinking ? (
          <div>
            <ThinkingEffortButton
              thinkingOptions={{
                enabled: activeThinkingOptions?.enabled || false,
                reasoningEffort: modelParameters.reasoningEffort,
              }}
              supportedReasoningEfforts={supportedReasoningEfforts}
              onUpdateThinkingOptions={handleUpdateThinkingOptions}
              onTrack={() => {
                trackVercelEvent("pinned-input-actions", {
                  type: "toggle-thinking",
                });
              }}
            />
          </div>
        ) : null}
        {edittingIndex === -1 &&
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
        (edittingIndex === -1 &&
          !hiddenInputActions.includes("open-editor")) ? (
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
              openEditor();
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
                className={joinClassNames(
                  openEditorClicked ? "" : "animate-activity-text",
                )}
              >
                <Trans id="-2KIdc" /* Open Editor */ />
              </Text>
            ) : null}
          </button>
        ) : null}
      </OpenAiAgentsSection>
      {content.length && isWideViewport() ? (
        <MessageCostEstimate
          content={content}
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
