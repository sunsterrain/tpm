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
import { Stack } from "../../components/ui/Stack.jsx";
export function renderComposerTextArea({
  inert,
  character,
  setCharacter,
  edittingIndex,
  sY: sY2,
  divRef,
  sJ: sJ2,
  rt: rt2,
  rL: rL2,
  dk: dk2,
  systemCharacters,
  orgPrompts,
  systemModels,
  orgModelSettings,
  allowChangeModel,
  fallbackCharacter,
  chatFeatures,
  orgForcedCharacter,
  sC: sC2,
  hiddenInputActions,
  setHiddenInputActions,
  rA: rA2,
  lp: lp2,
  t_: t_2,
  enableKB,
  d0: value,
  nZ: nZ2,
  lx: lx2,
  lg: lg2,
  enableBackgroundMode,
  setEnableBackgroundMode,
  renderShortcut,
  sZ: sZ2,
  divRef2,
  sX: sX2,
  aj: aj2,
  divRef4,
  ol: ol2,
  av: av2,
  iB: iB2,
  iR: iR2,
  rw: rw2,
  aK: aK2,
  onNotification,
  aH: aH2,
  dj: dj2,
  aO: aO2,
  a_: a_2,
  l6: callback,
  l3: callback2,
  content,
  enterToSend,
  dF: dF2,
  loading,
  op: op2,
  messages,
  on: on2,
  e3: value2,
  onNewChatRequested,
  oi: oi2,
  oo: oo2,
  sidebarOpen,
  dz: dz2,
  aW: aW2,
  fontSize2,
  r5: value3,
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
          <Stack
            layout="row"
            align="center"
            justify="start"
            gap="2"
            fullWidth
            padding="2"
          >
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
          </Stack>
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
          {-1 === edittingIndex && sY2 ? (
            <div
              ref={divRef}
              className="h-fit mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] dark:bg-[--main-dark-popup-color] z-50 w-[calc(100vw-2rem)] sm:w-[330px] rounded-xl bg-white shadow-lg focus:outline-none dark:bg-zinc-900 overflow-hidden absolute bottom-full start-0 -translate-y-2"
            >
              <ChatSearch
                onEscape={({ reset } = {}) => {
                  sJ2(false);
                  reset && rt2("");
                  rL2();
                }}
                onSelected={dk2}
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
                hasOutputEffect={sC2}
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
                showKBToggle={rA2}
                showThinkingToggle={lp2}
                showBackgroundModeToggle={
                  t_2?.backgroundSupported &&
                  isChatFeatureEnabled("showBackgroundMode", chatFeatures)
                }
                toggleActions={{
                  "toggle-kb": {
                    enabled: enableKB,
                    setEnabled: value,
                  },
                  "toggle-thinking": {
                    enabled: nZ2?.enabled || false,
                    setEnabled: function (value4) {
                      let found = lx2?.find((value5) => "none" !== value5);
                      lg2(
                        value4 && found
                          ? {
                              enabled: true,
                              reasoningEffort: found,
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
          {-1 === edittingIndex && sZ2 && (
            <div
              ref={divRef2}
              className="flex flex-col gap-y-3 antialiased p-3 w-full h-fit bg-white dark:bg-[--main-dark-popup-color] overflow-hidden border border-slate-200 dark:border-white/[15%] rounded-[18px] shadow-lg absolute bottom-full start-0"
            >
              <AgentCombobox
                systemCharacters={systemCharacters}
                onEscape={({ reset } = {}) => {
                  sX2(false);
                  rL2();
                }}
                onSelected={(event) => {
                  if (event.id === fallbackCharacter?.id)
                    toast.success(
                      i18n._({
                        id: "4cp8tX",
                        values: {
                          0: fallbackCharacter.title,
                        },
                      }),
                    );
                  else {
                    setCharacter(event);
                    rt2((text) =>
                      text.endsWith("@") ? text.slice(0, -1) : text,
                    );
                    setTimeout(() => {
                      rL2();
                    }, 300);
                  }
                }}
              />
            </div>
          )}
          {-1 === edittingIndex && aj2 ? (
            <div
              ref={divRef4}
              className="flex flex-col gap-y-3 antialiased p-3 w-full h-fit bg-white dark:bg-[--main-dark-popup-color] overflow-hidden border border-slate-200 dark:border-white/[15%] rounded-[18px] shadow-lg absolute bottom-full start-0"
            >
              <PromptCombobox
                onApply={(event) => {
                  ol2(event);
                  av2(false);
                }}
                orgPrompts={orgPrompts}
                onEscape={({ reset } = {}) => {
                  av2(false);
                  rL2();
                }}
                onPreview={(event) => {
                  iB2(event);
                  iR2(true);
                }}
              />
            </div>
          ) : null}
          <ReactTextareaAutosizeReactTextareaAutosize
            ref={rw2}
            disabled={inert}
            onHeightChange={(event, { rowHeight }) => {
              let current = rw2.current;
              if (!current) return;
              let style = window.getComputedStyle(current),
                amount =
                  parseFloat(style.paddingTop) +
                  parseFloat(style.paddingBottom),
                amount2 =
                  parseFloat(style.borderTopWidth) +
                  parseFloat(style.borderBottomWidth),
                amount3 =
                  "border-box" === style.boxSizing
                    ? event - amount - amount2
                    : event;
              aK2((rowHeight > 0 ? amount3 / rowHeight : 0) >= 2.5);
            }}
            onFocus={() => {
              onNotification?.(false);
              aH2(true);
            }}
            onBlur={() => {
              aH2(false);
            }}
            onPaste={async (event) => {
              if (
                Array.from(event.clipboardData.items).find(
                  (item) => "text/plain" === item.type,
                )
              ) {
                let list = event.clipboardData.getData("text/plain");
                if (list.length > 16e3) {
                  event.preventDefault();
                  event.stopPropagation();
                  dj2([
                    {
                      type: "tm_text_file",
                      includeFullText: true,
                      text: list,
                      metadata: {
                        name: "clipboard.txt",
                        source: "clipboard",
                        characters: list.length,
                        estimatedTokens: estimateTokenCountMemoized(list),
                      },
                      id: uuidv4(),
                    },
                  ]);
                }
              } else if (event.clipboardData.files.length > 0) {
                event.preventDefault();
                event.stopPropagation();
                if (!isChatFeatureEnabled("uploadDocument", chatFeatures))
                  return void toast.error(
                    i18n._({
                      id: "Om34YK",
                    }),
                  );
                try {
                  aO2(
                    [
                      ...a_2,
                      ...(await Promise.all(
                        Array.from(event.clipboardData.files).map((item) =>
                          fileToAttachment(item, {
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
            onKeyDown={(event) => {
              if (!event.isComposing && 229 !== event.keyCode) {
                if (
                  "Enter" === event.key &&
                  (event.metaKey || event.ctrlKey) &&
                  !event.shiftKey
                ) {
                  event.preventDefault();
                  callback();
                  return;
                }
                if ("Enter" === event.key && event.altKey && edittingIndex > -1)
                  return void callback2({
                    edittingIndex,
                    content,
                    attachmentFiles: a_2,
                    regenerate: false,
                  });
                if ("Enter" === event.key && enterToSend && !event.shiftKey) {
                  event.preventDefault();
                  callback();
                  return;
                }
                if ("ArrowUp" === event.key && !dF2 && !loading) {
                  event.preventDefault();
                  op2(
                    messages.findLastIndex(
                      (message) => "user" === message.role,
                    ),
                  );
                  return;
                }
                if ("Escape" === event.key && edittingIndex > -1) {
                  event.preventDefault();
                  on2();
                  return;
                }
                if ("Escape" === event.key && character) {
                  event.preventDefault();
                  setCharacter(null);
                  return;
                }
                if ("Escape" === event.key && fallbackCharacter && value2) {
                  event.preventDefault();
                  onNewChatRequested();
                  return;
                }
                if ("Escape" === event.key && sZ2) {
                  event.preventDefault();
                  sX2(false);
                  return;
                }
                if ("Escape" === event.key && sY2) {
                  event.preventDefault();
                  sJ2(false);
                  return;
                }
                if ("Escape" === event.key && loading && !content) {
                  event.preventDefault();
                  oi2();
                  return;
                }
                if ("Tab" === event.key && content) {
                  oo2() && event.preventDefault();
                  return;
                }
              }
            }}
            id="chat-input-textbox"
            autoFocus={!sidebarOpen && isWideViewport()}
            value={content}
            dir="auto"
            onChange={(event) => {
              let value4 = event.target.value || "";
              "/" === value4 && -1 === edittingIndex && sJ2(true);
              dz2 &&
                (value4.endsWith(" @") || "@" === value4) &&
                -1 === edittingIndex &&
                sX2(true);
              rt2(value4);
            }}
            placeholder={
              aW2
                ? isChatFeatureEnabled("commandK", chatFeatures)
                  ? dz2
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
            maxLength={value3}
            maxRows={10}
          />
        </div>
      </div>
    </div>
  );
}
