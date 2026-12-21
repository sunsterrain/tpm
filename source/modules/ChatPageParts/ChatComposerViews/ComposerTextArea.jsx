import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { joinClassNames4 } from "../../ChatPage.jsx";
import { saveBlob as ChatStorage_y } from "../../ChatStorage.jsx";
import { fileToAttachment } from "../../attachments/AttachmentContentBuilders.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.jsx";
import { isChatFeatureEnabled, isWideViewport } from "../../ChatUtilities.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import ReactTextareaAutosizeReactTextareaAutosize from "react-textarea-autosize";
import { ChatSearch } from "../ChatSearch.jsx";
import { AgentCombobox } from "../AgentCombobox.jsx";
import { PromptCombobox } from "../PromptCombobox.jsx";
export function renderComposerTextArea({
  inert,
  character,
  setCharacter,
  edittingIndex,
  sY,
  divRef,
  sJ,
  rt,
  rL,
  dk,
  systemCharacters,
  orgPrompts,
  systemModels,
  orgModelSettings,
  allowChangeModel,
  fallbackCharacter,
  chatFeatures,
  orgForcedCharacter,
  sC,
  hiddenInputActions,
  setHiddenInputActions,
  rA,
  lp,
  t_,
  enableKB,
  d0,
  nZ,
  lx,
  lg,
  enableBackgroundMode,
  setEnableBackgroundMode,
  renderShortcut,
  sZ,
  divRef2,
  sX,
  aj,
  divRef4,
  ol,
  av,
  iB,
  iR,
  rw,
  aK,
  onNotification,
  aH,
  dj,
  aO,
  a_,
  l6,
  l3,
  content,
  enterToSend,
  dF,
  loading,
  op,
  messages,
  on,
  e3,
  onNewChatRequested,
  oi,
  oo,
  sidebarOpen,
  dz,
  aW,
  fontSize2,
  r5,
}) {
  return (
    <div
      className={joinClassNames4("w-full", inert ? "opacity-50 grayscale" : "")}
      inert={inert}
    >
      {character ? (
        <div
          data-element-id="inline-character-label"
          className="text-sm text-slate-600 dark:text-slate-400 pb-0.5 rounded-t-xl flex space-x-1 w-full truncate -mb-1 bg-slate-100 dark:bg-slate-950"
        >
          <div className="flex items-center justify-start gap-2 w-full p-2">
            <ResolvedImageAndCharacterAvatar
              character={character}
              size="rounded-small"
            />
            <span>
              <Trans
                id="9SpTGy"
                values={{
                  0: character.title,
                }}
                components={{
                  0: <b />,
                }}
              />
            </span>
          </div>
          <button
            data-element-id="chat-input-remove-agent-button"
            aria-label={i18n._({
              id: "WEzOdk",
            })}
            onClick={() => setCharacter(null)}
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      ) : null}
      <div>
        <div
          data-element-id="chat-input-textbox-container"
          className={joinClassNames4(
            edittingIndex > -1 ? "editing" : "",
            "relative w-full",
          )}
        >
          {-1 === edittingIndex && sY ? (
            <div
              ref={divRef}
              className="h-fit mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] z-50 w-[calc(100vw-2rem)] sm:w-[330px] rounded-xl bg-white shadow-lg focus:outline-none dark:bg-zinc-900 overflow-hidden absolute bottom-full start-0 -translate-y-2"
            >
              <ChatSearch
                onEscape={({ reset } = {}) => {
                  sJ(false);
                  reset && rt("");
                  rL();
                }}
                onSelected={dk}
                showFooter={false}
                systemCharacters={systemCharacters}
                orgPrompts={orgPrompts}
                systemModels={systemModels}
                modelEnabledMap={orgModelSettings}
                allowChangeModel={
                  allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel
                }
                showCharacters={
                  isChatFeatureEnabled("pickCharacters", chatFeatures) &&
                  !orgForcedCharacter
                }
                showPromptsLibrary={isChatFeatureEnabled(
                  "promptLibrary",
                  chatFeatures,
                )}
                showOutputSettings={isChatFeatureEnabled(
                  "outputSettings",
                  chatFeatures,
                )}
                hasOutputEffect={sC}
                showModel={isChatFeatureEnabled("modelSettings", chatFeatures)}
                showFileUpload={isChatFeatureEnabled(
                  "uploadDocument",
                  chatFeatures,
                )}
                showVoiceInput={isChatFeatureEnabled(
                  "voiceInput",
                  chatFeatures,
                )}
                hiddenInputActions={hiddenInputActions}
                setHiddenInputActions={setHiddenInputActions}
                showKBToggle={rA}
                showThinkingToggle={lp}
                showBackgroundModeToggle={
                  t_?.backgroundSupported &&
                  isChatFeatureEnabled("showBackgroundMode", chatFeatures)
                }
                toggleActions={{
                  "toggle-kb": {
                    enabled: enableKB,
                    setEnabled: d0,
                  },
                  "toggle-thinking": {
                    enabled: nZ?.enabled || false,
                    setEnabled: function (e) {
                      let t = lx?.find((e) => "none" !== e);
                      lg(
                        e && t
                          ? {
                              enabled: true,
                              reasoningEffort: t,
                            }
                          : null,
                      );
                    },
                  },
                  "toggle-background-mode": {
                    enabled: enableBackgroundMode,
                    setEnabled: setEnableBackgroundMode,
                  },
                }}
                renderShortcut={renderShortcut}
              />
            </div>
          ) : null}
          {-1 === edittingIndex && sZ && (
            <div
              ref={divRef2}
              className="flex flex-col gap-y-3 antialiased p-3 w-full h-fit bg-white dark:bg-[--main-dark-popup-color] overflow-hidden border border-slate-200 dark:border-white/[15%] rounded-[18px] shadow-lg absolute bottom-full start-0"
            >
              <AgentCombobox
                systemCharacters={systemCharacters}
                onEscape={({ reset } = {}) => {
                  sX(false);
                  rL();
                }}
                onSelected={(e) => {
                  if (e.id === fallbackCharacter?.id)
                    toast.success(
                      i18n._({
                        id: "4cp8tX",
                        values: {
                          0: fallbackCharacter.title,
                        },
                      }),
                    );
                  else {
                    setCharacter(e);
                    rt((e) => (e.endsWith("@") ? e.slice(0, -1) : e));
                    setTimeout(() => {
                      rL();
                    }, 300);
                  }
                }}
              />
            </div>
          )}
          {-1 === edittingIndex && aj ? (
            <div
              ref={divRef4}
              className="flex flex-col gap-y-3 antialiased p-3 w-full h-fit bg-white dark:bg-[--main-dark-popup-color] overflow-hidden border border-slate-200 dark:border-white/[15%] rounded-[18px] shadow-lg absolute bottom-full start-0"
            >
              <PromptCombobox
                onApply={(e) => {
                  ol(e);
                  av(false);
                }}
                orgPrompts={orgPrompts}
                onEscape={({ reset } = {}) => {
                  av(false);
                  rL();
                }}
                onPreview={(e) => {
                  iB(e);
                  iR(true);
                }}
              />
            </div>
          ) : null}
          <ReactTextareaAutosizeReactTextareaAutosize
            ref={rw}
            disabled={inert}
            onHeightChange={(e, { rowHeight }) => {
              let s = rw.current;
              if (!s) return;
              let a = window.getComputedStyle(s),
                n = parseFloat(a.paddingTop) + parseFloat(a.paddingBottom),
                i =
                  parseFloat(a.borderTopWidth) +
                  parseFloat(a.borderBottomWidth),
                r = "border-box" === a.boxSizing ? e - n - i : e;
              aK((rowHeight > 0 ? r / rowHeight : 0) >= 2.5);
            }}
            onFocus={() => {
              onNotification?.(false);
              aH(true);
            }}
            onBlur={() => {
              aH(false);
            }}
            onPaste={async (e) => {
              if (
                Array.from(e.clipboardData.items).find(
                  (e) => "text/plain" === e.type,
                )
              ) {
                let t = e.clipboardData.getData("text/plain");
                if (t.length > 16e3) {
                  e.preventDefault();
                  e.stopPropagation();
                  dj([
                    {
                      type: "tm_text_file",
                      includeFullText: true,
                      text: t,
                      metadata: {
                        name: "clipboard.txt",
                        source: "clipboard",
                        characters: t.length,
                        estimatedTokens: estimateTokenCountMemoized(t),
                      },
                      id: uuidv4(),
                    },
                  ]);
                }
              } else if (e.clipboardData.files.length > 0) {
                e.preventDefault();
                e.stopPropagation();
                if (!isChatFeatureEnabled("uploadDocument", chatFeatures))
                  return void toast.error(
                    i18n._({
                      id: "Om34YK",
                    }),
                  );
                try {
                  aO(
                    [
                      ...a_,
                      ...(await Promise.all(
                        Array.from(e.clipboardData.files).map((e) =>
                          fileToAttachment(e, {
                            saveBlob: ChatStorage_y,
                          }),
                        ),
                      )),
                    ].filter(Boolean),
                  );
                } catch (error) {
                  console.error(
                    "error while parsing files from clipboard:",
                    error,
                  );
                  let message = error.message;
                  toast.error(
                    i18n._({
                      id: "Uhcg5w",
                      values: {
                        errorMessage: message,
                      },
                    }),
                  );
                }
                return;
              }
            }}
            onKeyDown={(e) => {
              if (!e.isComposing && 229 !== e.keyCode) {
                if (
                  "Enter" === e.key &&
                  (e.metaKey || e.ctrlKey) &&
                  !e.shiftKey
                ) {
                  e.preventDefault();
                  l6();
                  return;
                }
                if ("Enter" === e.key && e.altKey && edittingIndex > -1)
                  return void l3({
                    edittingIndex,
                    content,
                    attachmentFiles: a_,
                    regenerate: false,
                  });
                if ("Enter" === e.key && enterToSend && !e.shiftKey) {
                  e.preventDefault();
                  l6();
                  return;
                }
                if ("ArrowUp" === e.key && !dF && !loading) {
                  e.preventDefault();
                  op(messages.findLastIndex((e) => "user" === e.role));
                  return;
                }
                if ("Escape" === e.key && edittingIndex > -1) {
                  e.preventDefault();
                  on();
                  return;
                }
                if ("Escape" === e.key && character) {
                  e.preventDefault();
                  setCharacter(null);
                  return;
                }
                if ("Escape" === e.key && fallbackCharacter && e3) {
                  e.preventDefault();
                  onNewChatRequested();
                  return;
                }
                if ("Escape" === e.key && sZ) {
                  e.preventDefault();
                  sX(false);
                  return;
                }
                if ("Escape" === e.key && sY) {
                  e.preventDefault();
                  sJ(false);
                  return;
                }
                if ("Escape" === e.key && loading && !content) {
                  e.preventDefault();
                  oi();
                  return;
                }
                if ("Tab" === e.key && content) {
                  oo() && e.preventDefault();
                  return;
                }
              }
            }}
            id="chat-input-textbox"
            autoFocus={!sidebarOpen && isWideViewport()}
            value={content}
            dir="auto"
            onChange={(e) => {
              let t = e.target.value || "";
              "/" === t && -1 === edittingIndex && sJ(true);
              dz &&
                (t.endsWith(" @") || "@" === t) &&
                -1 === edittingIndex &&
                sX(true);
              rt(t);
            }}
            placeholder={
              aW
                ? isChatFeatureEnabled("commandK", chatFeatures)
                  ? dz
                    ? i18n._({
                        id: "GxaPa_",
                      })
                    : i18n._({
                        id: "Kfz6IH",
                      })
                  : i18n._({
                      id: "CVVC-5",
                    })
                : isWideViewport()
                  ? i18n._({
                      id: "gBJdgA",
                    })
                  : i18n._({
                      id: "CVVC-5",
                    })
            }
            data-element-id="chat-input-textbox"
            className={joinClassNames4(
              "relative p-3 font-normal block w-full rounded-md border-0 text-gray-900 placeholder:text-slate-600 dark:placeholder:text-slate-400 min-h-[36px] resize-none bg-transparent dark:text-white main-chat-input focus:ring-0 max-h-[500px] unicode-plaintext",
              {
                small: "sm:text-sm sm:leading-5",
                medium: "text-base leading-6",
                large: "text-lg",
                extra: "text-xl",
                "2extra": "text-2xl",
              }[fontSize2] || "",
            )}
            maxLength={r5}
            maxRows={10}
          />
        </div>
      </div>
    </div>
  );
}
