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
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";
export function ComposerActions({
  inert,
  edittingIndex,
  rS: rS2,
  dk: dk2,
  sJ: sJ2,
  systemCharacters,
  orgPrompts,
  orgModelSettings,
  systemModels,
  rf: rf2,
  chatFeatures,
  orgForcedCharacter,
  allowChangeModel,
  fallbackCharacter,
  hiddenInputActions,
  buttonRef2,
  sX: sX2,
  buttonRef,
  av: av2,
  sr: sr2,
  sC: sC2,
  rr: rr2,
  dj: dj2,
  messages,
  az: az2,
  content,
  voiceAutoSend,
  loading,
  rt: rt2,
  rw: rw2,
  rL: rL2,
  l1: callback,
  l9: callback2,
  iy: iy2,
  iw: iw2,
  renderShortcut,
  rA: rA2,
  enableKB,
  d0: value,
  lp: lp2,
  nZ: nZ2,
  modelParameters,
  lx: lx2,
  lg: lg2,
  t_: t_2,
  enableBackgroundMode,
  setEnableBackgroundMode,
  aV: aV2,
  ng: ng2,
  setOpenEditorClicked,
  openEditorClicked,
  fallbackModel,
  allowToShowCostEstimation,
  showEstimatedCost2,
}) {
  return (
    <Row
      inert={inert}
      justify="start"
      gap="2"
      grow
      minZero
      className={joinClassNames4(
        inert ? "opacity-50 grayscale" : "scroll-indicator-gradient",
      )}
    >
      <div className="flex items-center justify-start gap-1 w-full md:w-fit overflow-x-auto flex-nowrap no-scrollbar sm:pe-0 pe-6">
        {-1 === edittingIndex ? (
          <SearchShortcutButtonView
            className={composerActionButtonClasses.default}
            canUseCommunityPrompts={rS2}
            onSelected={dk2}
            controlled={true}
            setOpen={sJ2}
            systemCharacters={systemCharacters}
            orgPrompts={orgPrompts}
            modelEnabledMap={orgModelSettings}
            systemModels={systemModels}
            setModel={rf2}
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
              sX2((value2) => !value2);
            }}
            className={composerActionButtonClasses.default}
          >
            <ChatbotIcon className="w-5 h-5" />
            <ScreenReaderText>
              <Trans id="uHkL3b" />
            </ScreenReaderText>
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
              av2((value2) => !value2);
              trackVercelEvent("pinned-input-actions", {
                type: "prompt-library",
              });
            }}
            className={composerActionButtonClasses.default}
          >
            <BookmarkBookIcon className="w-5 h-5" />
            <ScreenReaderText>
              <Trans id="MqJtNb" />
            </ScreenReaderText>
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
              sr2(true);
              trackVercelEvent("pinned-input-actions", {
                type: "output-settings",
              });
            }}
            className={composerActionButtonClasses.default}
          >
            <Text position="relative">
              <MagicWandIcon className="w-5 h-5" />
              <ScreenReaderText>
                <Trans id="WKm6XW" />
              </ScreenReaderText>
              {sC2 ? (
                <span className="bg-orange-500 w-2 h-2 rounded-full inline-block absolute bottom-[0.9px] -end-[0.8px]" />
              ) : null}
            </Text>
          </button>
        ) : null}
        {isChatFeatureEnabled("uploadDocument", chatFeatures) ? (
          <UploadDocumentButtonView
            ref={rr2}
            onAttachmentsParsed={dj2}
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
            onCompleted={(event, value2) => {
              if (!az2.current && (event = (content || "") + event))
                if (!voiceAutoSend || loading || value2?.preventAutoSend) {
                  rt2(event);
                  setTimeout(() => {
                    if (rw2.current) {
                      rL2(true);
                      rw2.current.setSelectionRange(
                        event.length,
                        event.length,
                        "forward",
                      );
                    }
                  }, 300);
                } else {
                  if (!callback()) return;
                  callback2(event);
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
            setOpen={iy2}
            open={iw2}
            shortcut={renderShortcut("openVoiceInput")}
            onTrack={() => {
              trackVercelEvent("pinned-input-actions", {
                type: "voice-input",
              });
            }}
          />
        ) : null}
        {-1 === edittingIndex &&
        rA2 &&
        !hiddenInputActions.includes("toggle-kb") ? (
          <div>
            <ToggleKbButtonView
              enableKB={enableKB}
              setEnableKB={value}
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
        lp2 ? (
          <div>
            <ThinkingEffortButton
              thinkingOptions={{
                enabled: nZ2?.enabled || false,
                reasoningEffort: modelParameters.reasoningEffort,
              }}
              supportedReasoningEfforts={lx2}
              onUpdateThinkingOptions={lg2}
              onTrack={() => {
                trackVercelEvent("pinned-input-actions", {
                  type: "toggle-thinking",
                });
              }}
            />
          </div>
        ) : null}
        {-1 === edittingIndex &&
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
        {aV2 ||
        (-1 === edittingIndex &&
          !hiddenInputActions.includes("open-editor")) ? (
          <button
            data-element-id="chat-input-open-editor-button"
            type="button"
            aria-label={i18n._({
              id: "-2KIdc",
            })}
            data-tooltip-content={
              aV2
                ? undefined
                : i18n._({
                    id: "-2KIdc",
                  })
            }
            data-tooltip-id={aV2 ? undefined : "global"}
            onClick={() => {
              ng2();
              setOpenEditorClicked(true);
              trackVercelEvent("pinned-input-actions", {
                type: "open-editor",
              });
            }}
            className={joinClassNames4(
              composerActionButtonClasses.default,
              aV2
                ? "!w-auto px-2 bg-white/70 ring-1 ring-inset ring-slate-900/10 dark:bg-white/5 dark:ring-white/15"
                : "",
            )}
          >
            <PencilLineIcon className="w-5 h-5 shrink-0" />
            {aV2 ? (
              <Text
                scale="sm"
                nowrap
                className={joinClassNames4(
                  openEditorClicked ? "" : "animate-activity-text",
                )}
              >
                <Trans id="-2KIdc" />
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
            showEstimatedCost2
          }
          modelInfo={t_2}
        />
      ) : null}
    </Row>
  );
}
