import { ChatbotIcon } from "../../icons/ChatbotIcon.jsx";
import { ow, SearchShortcutButtonView, ds, ChatUtilitiesApi, ChatStorageSection13, Locale, AccountSection1, ChatbotIconApi, Translation, ChatStorageApi, ChatStorageSection10, DocumentUploadAndTextInputSection1, ChatStorageSection14, ContentModelView } from "../../ChatPage.jsx";
import { VoiceInputButtonView } from "../VoiceInputButtonView.jsx";
import { ToggleKbButtonView } from "../ToggleKbButtonView.jsx";
import { ToggleThinkingButtonView2 } from "../ToggleThinkingButtonView2.jsx";
import { ToggleThinkingButtonView } from "../ToggleThinkingButtonView.jsx";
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
  showEstimatedCost2
}) {
  return <div inert={inert} className={ow("flex items-center justify-start gap-2 min-w-0 flex-1", inert ? "opacity-50 grayscale" : "scroll-indicator-gradient")}>
                                            {[<div className={"flex items-center justify-start gap-1 w-full md:w-fit overflow-x-auto flex-nowrap no-scrollbar sm:pe-0 pe-6"}>
                                                {[-1 === edittingIndex ? <SearchShortcutButtonView className={ds.default} canUseCommunityPrompts={rS} onSelected={dk} controlled={true} setOpen={sJ} systemCharacters={systemCharacters} orgPrompts={orgPrompts} modelEnabledMap={orgModelSettings} systemModels={systemModels} setModel={rf} showPromptsLibrary={(0, ChatUtilitiesApi.isChatFeatureEnabled)("promptLibrary", chatFeatures)} showCharacters={(0, ChatUtilitiesApi.isChatFeatureEnabled)("pickCharacters", chatFeatures) && !orgForcedCharacter} allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel}>
                                                      {<ChatStorageSection13.f className={"w-5 h-5 shrink-0"} />}
                                                    </SearchShortcutButtonView> : null, -1 === edittingIndex && (0, ChatUtilitiesApi.isChatFeatureEnabled)("pickCharacters", chatFeatures) && !hiddenInputActions.includes("open-ai-characters") ? <button data-element-id={"chat-input-agents-button"} ref={buttonRef2} aria-label={Locale.f._({
        id: "5QB-9J"
      })} data-tooltip-content={Locale.f._({
        id: "5QB-9J"
      })} data-tooltip-id={"global"} onClick={() => {
        (0, AccountSection1.f)("pinned-input-actions", {
          type: "ai-characters"
        }), sX(e => !e);
      }} className={ds.default}>
                                                      {[<ChatbotIcon className={"w-5 h-5"} />, <span className={"sr-only"}>
                                                          {<Translation.O id={"uHkL3b"} />}
                                                        </span>]}
                                                    </button> : null, -1 === edittingIndex && (0, ChatUtilitiesApi.isChatFeatureEnabled)("promptLibrary", chatFeatures) && !hiddenInputActions.includes("open-prompt-library") ? <button data-element-id={"chat-input-prompt-library-button"} ref={buttonRef} aria-label={Locale.f._({
        id: "YlMBWw"
      })} data-tooltip-content={Locale.f._({
        id: "YlMBWw"
      })} data-tooltip-id={"global"} onClick={() => {
        av(e => !e), (0, AccountSection1.f)("pinned-input-actions", {
          type: "prompt-library"
        });
      }} className={ds.default}>
                                                      {[<ChatStorageApi.f className={"w-5 h-5"} />, <span className={"sr-only"}>
                                                          {<Translation.O id={"MqJtNb"} />}
                                                        </span>]}
                                                    </button> : null, -1 === edittingIndex && (0, ChatUtilitiesApi.isChatFeatureEnabled)("outputSettings", chatFeatures) && !hiddenInputActions.includes("open-output-settings") ? <button data-element-id={"chat-input-output-settings-button"} aria-label={Locale.f._({
        id: "C1eqRN"
      })} data-tooltip-content={Locale.f._({
        id: "C1eqRN"
      })} data-tooltip-id={"global"} onClick={() => {
        sr(true), (0, AccountSection1.f)("pinned-input-actions", {
          type: "output-settings"
        });
      }} className={ds.default}>
                                                      {<span className={"relative"}>
                                                          {[<ChatStorageSection10.f className={"w-5 h-5"} />, <span className={"sr-only"}>
                                                              {<Translation.O id={"WKm6XW"} />}
                                                            </span>, sC ? <span className={"bg-orange-500 w-2 h-2 rounded-full inline-block absolute bottom-[0.9px] -end-[0.8px]"} /> : null]}
                                                        </span>}
                                                    </button> : null, (0, ChatUtilitiesApi.isChatFeatureEnabled)("uploadDocument", chatFeatures) ? <DocumentUploadAndTextInputSection1.f ref={rr} onAttachmentsParsed={dj} className={ow(-1 !== edittingIndex && messages[edittingIndex]?.role === "user" ? null : hiddenInputActions.includes("upload-files") ? "hidden" : null, ds.default)} onTrack={() => {
        (0, AccountSection1.f)("pinned-input-actions", {
          type: "upload-files"
        });
      }} /> : null, (0, ChatUtilitiesApi.isChatFeatureEnabled)("voiceInput", chatFeatures) ? <VoiceInputButtonView onCompleted={(e, t) => {
        if (!az.current && (e = (content || "") + e)) if (!voiceAutoSend || loading || t?.preventAutoSend) rt(e), setTimeout(() => {
          rw.current && (rL(true), rw.current.setSelectionRange(e.length, e.length, "forward"));
        }, 300);else {
          if (!l1()) return;
          l9(e);
        }
      }} className={ow(-1 !== edittingIndex ? "hidden sm:flex" : hiddenInputActions.includes("voice-input") ? "hidden" : null, ds.default)} setOpen={iy} open={iw} shortcut={renderShortcut("openVoiceInput")} onTrack={() => {
        (0, AccountSection1.f)("pinned-input-actions", {
          type: "voice-input"
        });
      }} /> : null, -1 === edittingIndex && rA && !hiddenInputActions.includes("toggle-kb") ? <div>
                                                      {<ToggleKbButtonView enableKB={enableKB} setEnableKB={d0} onTrack={() => {
          (0, AccountSection1.f)("pinned-input-actions", {
            type: "toggle-kb"
          });
        }} />}
                                                    </div> : null, -1 === edittingIndex && !hiddenInputActions.includes("toggle-thinking") && lp ? <div>
                                                      {<ToggleThinkingButtonView2 thinkingOptions={{
          enabled: nZ?.enabled || false,
          reasoningEffort: modelParameters.reasoningEffort
        }} supportedReasoningEfforts={lx} onUpdateThinkingOptions={lg} onTrack={() => {
          (0, AccountSection1.f)("pinned-input-actions", {
            type: "toggle-thinking"
          });
        }} />}
                                                    </div> : null, -1 === edittingIndex && t_?.backgroundSupported && (0, ChatUtilitiesApi.isChatFeatureEnabled)("showBackgroundMode", chatFeatures) && !hiddenInputActions.includes("toggle-background-mode") ? <div>
                                                      {<ToggleThinkingButtonView enableBackgroundMode={enableBackgroundMode} setEnableBackgroundMode={setEnableBackgroundMode} onTrack={() => {
          (0, AccountSection1.f)("pinned-input-actions", {
            type: "toggle-background-mode"
          });
        }} />}
                                                    </div> : null, aV || -1 === edittingIndex && !hiddenInputActions.includes("open-editor") ? <button data-element-id={"chat-input-open-editor-button"} type={"button"} aria-label={Locale.f._({
        id: "-2KIdc"
      })} data-tooltip-content={aV ? void 0 : Locale.f._({
        id: "-2KIdc"
      })} data-tooltip-id={aV ? void 0 : "global"} onClick={() => {
        ng(), setOpenEditorClicked(true), (0, AccountSection1.f)("pinned-input-actions", {
          type: "open-editor"
        });
      }} className={ow(ds.default, aV ? "!w-auto px-2 bg-white/70 ring-1 ring-inset ring-slate-900/10 dark:bg-white/5 dark:ring-white/15" : "")}>
                                                      {[<ChatStorageSection14.f className={"w-5 h-5 shrink-0"} />, aV ? <span className={ow("text-sm whitespace-nowrap", openEditorClicked ? "" : "animate-activity-text")}>
                                                            {<Translation.O id={"-2KIdc"} />}
                                                          </span> : null]}
                                                    </button> : null]}
                                              </div>, content.length && (0, ChatUtilitiesApi.isWideViewport)() ? <ContentModelView content={content} model={fallbackModel} showEstimatedCost={(0, ChatUtilitiesApi.isChatFeatureEnabled)("showChatInfo", chatFeatures) && allowToShowCostEstimation && showEstimatedCost2} modelInfo={t_} /> : null]}
                                          </div>;
}
