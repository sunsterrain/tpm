import { ChatbotIcon } from "../../icons/ChatbotIcon.jsx";
import {
  SearchShortcutButtonView,
  composerActionButtonClasses,
  ContentModelView,
} from "../../ChatPage.jsx";
import { PencilLineIcon } from "../../ChatStorage.jsx";
import { UploadDocumentButtonView } from "../../attachments/DocumentUploadAndTextInput.jsx";
import { MagicWandIcon } from "../../ChatStorage.jsx";
import { BookmarkBookIcon } from "../../ChatStorage.jsx";
import { trackVercelEvent } from "../../Account.jsx";
import { PlusIcon } from "../../ChatStorage.jsx";
import { isChatFeatureEnabled, isWideViewport } from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { VoiceInputButton } from "../VoiceInputButton.jsx";
import { ToggleKbButton } from "../ToggleKbButton.jsx";
import { ThinkingEffortButton } from "../ThinkingEffortButton.jsx";
import { BackgroundModeButton } from "../BackgroundModeButton.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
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
  buttonRef2,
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
  modelInfo: t_2,
  enableBackgroundMode,
  setEnableBackgroundMode,
  shouldShowDraftEditorButton,
  openEditor,
  setOpenEditorClicked,
  openEditorClicked,
  fallbackModel,
  allowToShowCostEstimation,
  showEstimatedCost2: showEstimatedCost,
}) {
  return (
    <Row
      inert={inert}
      justify="start"
      gap="2"
      grow
      minZero
      className={joinClassNames(
        inert ? "opacity-50 grayscale" : "scroll-indicator-gradient",
      )}
    >
      <Stack
        layout="row"
        align="center"
        justify="start"
        gap="1"
        fullWidth
        overflow="xAuto"
        pe="6"
        className="md:w-fit flex-nowrap no-scrollbar sm:pe-0"
      >
        {edittingIndex === -1 ? (
          <SearchShortcutButtonView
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
          </SearchShortcutButtonView>
        ) : null}
        {edittingIndex === -1 &&
        isChatFeatureEnabled("pickCharacters", chatFeatures) &&
        !hiddenInputActions.includes("open-ai-characters") ? (
          <button
            data-element-id="chat-input-agents-button"
            ref={buttonRef2}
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
              {hasOutputSettings ? (
                <Text
                  box="2"
                  rounded="full"
                  position="absolute"
                  inlineBlock
                  fill="orange"
                  className="bottom-[0.9px] -end-[0.8px]"
                />
              ) : null}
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
        t_2?.backgroundSupported &&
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
      </Stack>
      {content.length && isWideViewport() ? (
        <ContentModelView
          content={content}
          model={fallbackModel}
          showEstimatedCost={
            isChatFeatureEnabled("showChatInfo", chatFeatures) &&
            allowToShowCostEstimation &&
            showEstimatedCost
          }
          modelInfo={t_2}
        />
      ) : null}
    </Row>
  );
}
