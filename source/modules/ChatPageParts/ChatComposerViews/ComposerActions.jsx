import { ChatbotIcon } from "../../icons/ChatbotIcon.jsx";
import {
  joinClassNames4,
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
import { VoiceInputButtonView } from "../VoiceInputButtonView.jsx";
import { ToggleKbButtonView } from "../ToggleKbButtonView.jsx";
import { ThinkingEffortButton } from "../ThinkingEffortButton.jsx";
import { BackgroundModeButton } from "../BackgroundModeButton.jsx";
export function renderComposerActions({
  inert,
  edittingIndex,
  rS,
  dk,
  sJ,
  systemCharacters,
  orgPrompts,
  orgModelSettings,
  systemModels,
  rf,
  chatFeatures,
  orgForcedCharacter,
  allowChangeModel,
  fallbackCharacter,
  hiddenInputActions,
  buttonRef2,
  sX,
  buttonRef,
  av,
  sr,
  sC,
  rr,
  dj,
  messages,
  az,
  content,
  voiceAutoSend,
  loading,
  rt,
  rw,
  rL,
  l1,
  l9,
  iy,
  iw,
  renderShortcut,
  rA,
  enableKB,
  d0,
  lp,
  nZ,
  modelParameters,
  lx,
  lg,
  t_,
  enableBackgroundMode,
  setEnableBackgroundMode,
  aV,
  ng,
  setOpenEditorClicked,
  openEditorClicked,
  fallbackModel,
  allowToShowCostEstimation,
  showEstimatedCost2,
}) {
  return (
    <div
      inert={inert}
      className={joinClassNames4(
        "flex items-center justify-start gap-2 min-w-0 flex-1",
        inert ? "opacity-50 grayscale" : "scroll-indicator-gradient",
      )}
    >
      <div className="flex items-center justify-start gap-1 w-full md:w-fit overflow-x-auto flex-nowrap no-scrollbar sm:pe-0 pe-6">
        {-1 === edittingIndex ? (
          <SearchShortcutButtonView
            className={composerActionButtonClasses.default}
            canUseCommunityPrompts={rS}
            onSelected={dk}
            controlled={true}
            setOpen={sJ}
            systemCharacters={systemCharacters}
            orgPrompts={orgPrompts}
            modelEnabledMap={orgModelSettings}
            systemModels={systemModels}
            setModel={rf}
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
        {-1 === edittingIndex &&
        isChatFeatureEnabled("pickCharacters", chatFeatures) &&
        !hiddenInputActions.includes("open-ai-characters") ? (
          <button
            data-element-id="chat-input-agents-button"
            ref={buttonRef2}
            aria-label={i18n._({
              id: "5QB-9J",
            })}
            data-tooltip-content={i18n._({
              id: "5QB-9J",
            })}
            data-tooltip-id="global"
            onClick={() => {
              trackVercelEvent("pinned-input-actions", {
                type: "ai-characters",
              });
              sX((e) => !e);
            }}
            className={composerActionButtonClasses.default}
          >
            <ChatbotIcon className="w-5 h-5" />
            <span className="sr-only">
              <Trans id="uHkL3b" />
            </span>
          </button>
        ) : null}
        {-1 === edittingIndex &&
        isChatFeatureEnabled("promptLibrary", chatFeatures) &&
        !hiddenInputActions.includes("open-prompt-library") ? (
          <button
            data-element-id="chat-input-prompt-library-button"
            ref={buttonRef}
            aria-label={i18n._({
              id: "YlMBWw",
            })}
            data-tooltip-content={i18n._({
              id: "YlMBWw",
            })}
            data-tooltip-id="global"
            onClick={() => {
              av((e) => !e);
              trackVercelEvent("pinned-input-actions", {
                type: "prompt-library",
              });
            }}
            className={composerActionButtonClasses.default}
          >
            <BookmarkBookIcon className="w-5 h-5" />
            <span className="sr-only">
              <Trans id="MqJtNb" />
            </span>
          </button>
        ) : null}
        {-1 === edittingIndex &&
        isChatFeatureEnabled("outputSettings", chatFeatures) &&
        !hiddenInputActions.includes("open-output-settings") ? (
          <button
            data-element-id="chat-input-output-settings-button"
            aria-label={i18n._({
              id: "C1eqRN",
            })}
            data-tooltip-content={i18n._({
              id: "C1eqRN",
            })}
            data-tooltip-id="global"
            onClick={() => {
              sr(true);
              trackVercelEvent("pinned-input-actions", {
                type: "output-settings",
              });
            }}
            className={composerActionButtonClasses.default}
          >
            <span className="relative">
              <MagicWandIcon className="w-5 h-5" />
              <span className="sr-only">
                <Trans id="WKm6XW" />
              </span>
              {sC ? (
                <span className="bg-orange-500 w-2 h-2 rounded-full inline-block absolute bottom-[0.9px] -end-[0.8px]" />
              ) : null}
            </span>
          </button>
        ) : null}
        {isChatFeatureEnabled("uploadDocument", chatFeatures) ? (
          <UploadDocumentButtonView
            ref={rr}
            onAttachmentsParsed={dj}
            className={joinClassNames4(
              -1 !== edittingIndex && messages[edittingIndex]?.role === "user"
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
          <VoiceInputButtonView
            onCompleted={(e, t) => {
              if (!az.current && (e = (content || "") + e))
                if (!voiceAutoSend || loading || t?.preventAutoSend) {
                  rt(e);
                  setTimeout(() => {
                    if (rw.current) {
                      rL(true);
                      rw.current.setSelectionRange(
                        e.length,
                        e.length,
                        "forward",
                      );
                    }
                  }, 300);
                } else {
                  if (!l1()) return;
                  l9(e);
                }
            }}
            className={joinClassNames4(
              -1 !== edittingIndex
                ? "hidden sm:flex"
                : hiddenInputActions.includes("voice-input")
                  ? "hidden"
                  : null,
              composerActionButtonClasses.default,
            )}
            setOpen={iy}
            open={iw}
            shortcut={renderShortcut("openVoiceInput")}
            onTrack={() => {
              trackVercelEvent("pinned-input-actions", {
                type: "voice-input",
              });
            }}
          />
        ) : null}
        {-1 === edittingIndex &&
        rA &&
        !hiddenInputActions.includes("toggle-kb") ? (
          <div>
            <ToggleKbButtonView
              enableKB={enableKB}
              setEnableKB={d0}
              onTrack={() => {
                trackVercelEvent("pinned-input-actions", {
                  type: "toggle-kb",
                });
              }}
            />
          </div>
        ) : null}
        {-1 === edittingIndex &&
        !hiddenInputActions.includes("toggle-thinking") &&
        lp ? (
          <div>
            <ThinkingEffortButton
              thinkingOptions={{
                enabled: nZ?.enabled || false,
                reasoningEffort: modelParameters.reasoningEffort,
              }}
              supportedReasoningEfforts={lx}
              onUpdateThinkingOptions={lg}
              onTrack={() => {
                trackVercelEvent("pinned-input-actions", {
                  type: "toggle-thinking",
                });
              }}
            />
          </div>
        ) : null}
        {-1 === edittingIndex &&
        t_?.backgroundSupported &&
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
        {aV ||
        (-1 === edittingIndex &&
          !hiddenInputActions.includes("open-editor")) ? (
          <button
            data-element-id="chat-input-open-editor-button"
            type="button"
            aria-label={i18n._({
              id: "-2KIdc",
            })}
            data-tooltip-content={
              aV
                ? void 0
                : i18n._({
                    id: "-2KIdc",
                  })
            }
            data-tooltip-id={aV ? void 0 : "global"}
            onClick={() => {
              ng();
              setOpenEditorClicked(true);
              trackVercelEvent("pinned-input-actions", {
                type: "open-editor",
              });
            }}
            className={joinClassNames4(
              composerActionButtonClasses.default,
              aV
                ? "!w-auto px-2 bg-white/70 ring-1 ring-inset ring-slate-900/10 dark:bg-white/5 dark:ring-white/15"
                : "",
            )}
          >
            <PencilLineIcon className="w-5 h-5 shrink-0" />
            {aV ? (
              <span
                className={joinClassNames4(
                  "text-sm whitespace-nowrap",
                  openEditorClicked ? "" : "animate-activity-text",
                )}
              >
                <Trans id="-2KIdc" />
              </span>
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
            showEstimatedCost2
          }
          modelInfo={t_}
        />
      ) : null}
    </div>
  );
}
