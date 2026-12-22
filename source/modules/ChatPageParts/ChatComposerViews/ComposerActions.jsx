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
export function ComposerActions({
  inert,
  edittingIndex,
  isChatFeatureEnabledResult,
  handleSelected,
  setFlag,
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
  setFlag2,
  buttonRef,
  setFlag3,
  setIsOpen,
  isMissing,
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
  callback,
  appendReplyAndSubmit,
  setFlag4: setOpen,
  isVoiceInputButtonOpen,
  renderShortcut,
  isMissing2,
  enableKB,
  setEnableKB,
  isMissing3,
  activeThinkingOptions,
  modelParameters,
  supportedReasoningEfforts,
  handleUpdateThinkingOptions,
  modelInfo: t_2,
  enableBackgroundMode,
  setEnableBackgroundMode,
  isMissing4,
  ng2,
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
      <div className="flex items-center justify-start gap-1 w-full md:w-fit overflow-x-auto flex-nowrap no-scrollbar sm:pe-0 pe-6">
        {edittingIndex === -1 ? (
          <SearchShortcutButtonView
            className={composerActionButtonClasses.default}
            canUseCommunityPrompts={isChatFeatureEnabledResult}
            onSelected={handleSelected}
            controlled={true}
            setOpen={setFlag}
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
              setFlag2((value2) => !value2);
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
              setFlag3((value2) => !value2);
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
              {isMissing ? (
                <span className="bg-orange-500 w-2 h-2 rounded-full inline-block absolute bottom-[0.9px] -end-[0.8px]" />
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
            onCompleted={(event, value2) => {
              if (
                !isSendWaitingRef.current &&
                (event = (content || "") + event)
              ) {
                if (!voiceAutoSend || loading || value2?.preventAutoSend) {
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
                  if (!callback()) return;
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
            setOpen={setOpen}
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
        isMissing2 &&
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
        isMissing3 ? (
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
        {isMissing4 ||
        (edittingIndex === -1 &&
          !hiddenInputActions.includes("open-editor")) ? (
          <button
            data-element-id="chat-input-open-editor-button"
            type="button"
            aria-label={i18n._({
              id: "-2KIdc" /* Open Editor */,
            })}
            data-tooltip-content={
              isMissing4
                ? undefined
                : i18n._({
                    id: "-2KIdc" /* Open Editor */,
                  })
            }
            data-tooltip-id={isMissing4 ? undefined : "global"}
            onClick={() => {
              ng2();
              setOpenEditorClicked(true);
              trackVercelEvent("pinned-input-actions", {
                type: "open-editor",
              });
            }}
            className={joinClassNames(
              composerActionButtonClasses.default,
              isMissing4
                ? "!w-auto px-2 bg-white/70 ring-1 ring-inset ring-slate-900/10 dark:bg-white/5 dark:ring-white/15"
                : "",
            )}
          >
            <PencilLineIcon className="w-5 h-5 shrink-0" />
            {isMissing4 ? (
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
      </div>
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
