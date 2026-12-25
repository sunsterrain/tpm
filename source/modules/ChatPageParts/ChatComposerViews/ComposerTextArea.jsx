import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatPage.jsx";
import { saveBlob as ChatStorage_y } from "../../ChatStorage.jsx";
import { fileToAttachment } from "../../attachments/AttachmentContentBuilders.jsx";
import { v4 as uuidv4 } from "uuid";
import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.jsx";
import { isChatFeatureEnabled, isWideViewport } from "../../ChatUtilities.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { ChatSearch } from "../ChatSearch.jsx";
import { AgentCombobox } from "../AgentCombobox.jsx";
import { PromptCombobox } from "../PromptCombobox.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { GrowingTextArea } from "../../components/ui/GrowingTextArea.jsx";
export function ComposerTextArea({
  inert,
  character,
  setCharacter,
  edittingIndex,
  isOutputSettingsOpen,
  outputSettingsMenuRef,
  setIsOutputSettingsOpen,
  handleMessageContentUpdate,
  focusTextInput,
  handleSelected,
  systemCharacters,
  orgPrompts,
  systemModels,
  orgModelSettings,
  allowChangeModel,
  fallbackCharacter,
  chatFeatures,
  orgForcedCharacter,
  hasOutputEffect,
  hiddenInputActions,
  setHiddenInputActions,
  showKBToggle,
  showThinkingToggle,
  modelInfo: t_2,
  enableKB,
  setEnabled,
  activeThinkingOptions,
  supportedReasoningEfforts,
  updateThinkingOptions,
  enableBackgroundMode,
  setEnableBackgroundMode,
  renderShortcut,
  isCharacterListOpen,
  characterListRef,
  setIsCharacterListOpen,
  showPromptSuggestions,
  promptLibraryRef,
  selectPrompt,
  setIsPromptLibraryOpen,
  setSelectedPrompt,
  setIsOpen,
  textInputRef,
  setIsInputMultiline,
  onNotification,
  setIsTextInputFocused,
  handleAttachmentsParsed,
  setDraftAttachments,
  draftAttachments: a_2,
  handleThemedButtonClick,
  saveEditedMessage,
  content,
  enterToSend,
  isMissing,
  loading,
  handleEditMessage,
  messages,
  cancelEditing,
  isNewChat,
  onNewChatRequested,
  handleThemedButtonClick2,
  acceptAutocomplete,
  sidebarOpen,
  isChatFeatureEnabledResult,
  isTextInputFocused,
  fontSize2: fontSize,
  maxLength,
}) {
  return (
    <Stack
      fullWidth
      opacity={inert ? "half" : undefined}
      grayscale={inert}
      inert={inert}
    >
      {character ? (
        <Stack
          data-element-id="inline-character-label"
          tone="body"
          layout="row"
          fullWidth
          textSize="sm"
          pb="0.5"
          spaceX="1"
          truncate
          fill="slateMist"
          className="rounded-t-xl -mb-1 dark:bg-slate-950"
        >
          <Row justify="start" gap="2" fullWidth padding="2">
            <ResolvedImageAndCharacterAvatar
              character={character}
              size="rounded-small"
            />
            <span>
              <Trans
                id="9SpTGy"
                /* Talking to <0>{0}</0> */ values={{
                  0: character.title,
                }}
                components={{
                  0: <b />,
                }}
              />
            </span>
          </Row>
          <Button
            data-element-id="chat-input-remove-agent-button"
            aria-label={i18n._({
              id: "WEzOdk" /* Remove AI agent from chat */,
            })}
            onClick={() => setCharacter(null)}
            tone="body"
            hoverTone="strong"
            padding="iconMd"
          >
            <CloseIcon className="h-4 w-4" />
          </Button>
        </Stack>
      ) : null}
      <div>
        <Stack
          data-element-id="chat-input-textbox-container"
          fullWidth
          position="relative"
          className={joinClassNames(edittingIndex > -1 ? "editing" : "")}
        >
          {edittingIndex === -1 && isOutputSettingsOpen ? (
            <Box
              ref={outputSettingsMenuRef}
              ringLine="glass"
              fill="page"
              position="absolute"
              padding="2"
              rounded="xl"
              mx="0"
              overflow="hidden"
              layer="50"
              edges="start"
              shadow="lg"
              fitHeight
              className="dark:bg-[--main-dark-popup-color] w-[calc(100vw-2rem)] sm:w-[330px] focus:outline-none bottom-full -translate-y-2"
            >
              <ChatSearch
                onEscape={({ reset } = {}) => {
                  setIsOutputSettingsOpen(false);
                  if (reset) {
                    handleMessageContentUpdate("");
                  }
                  focusTextInput();
                }}
                onSelected={handleSelected}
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
                hasOutputEffect={hasOutputEffect}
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
                showKBToggle={showKBToggle}
                showThinkingToggle={showThinkingToggle}
                showBackgroundModeToggle={
                  t_2?.backgroundSupported &&
                  isChatFeatureEnabled("showBackgroundMode", chatFeatures)
                }
                toggleActions={{
                  "toggle-kb": {
                    enabled: enableKB,
                    setEnabled,
                  },
                  "toggle-thinking": {
                    enabled: activeThinkingOptions?.enabled || false,
                    setEnabled: function (enabled) {
                      const found = supportedReasoningEfforts?.find(
                        (supportedReasoningEffort) =>
                          supportedReasoningEffort !== "none",
                      );
                      updateThinkingOptions(
                        enabled && found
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
            </Box>
          ) : null}
          {edittingIndex === -1 && isCharacterListOpen && (
            <Stack
              ref={characterListRef}
              layout="column"
              fill="popup"
              fullWidth
              position="absolute"
              padding="3"
              gapY="3"
              overflow="hidden"
              bordered
              antialiased
              line="slateLight"
              edges="start"
              shadow="lg"
              fitHeight
              className="dark:border-white/[15%] rounded-[18px] bottom-full"
            >
              <AgentCombobox
                systemCharacters={systemCharacters}
                onEscape={({ reset } = {}) => {
                  setIsCharacterListOpen(false);
                  focusTextInput();
                }}
                onSelected={(event) => {
                  if (event.id === fallbackCharacter?.id)
                    toast.success(
                      i18n._({
                        id: "4cp8tX" /* {0} is already selected */,
                        values: {
                          0: fallbackCharacter.title,
                        },
                      }),
                    );
                  else {
                    setCharacter(event);
                    handleMessageContentUpdate((text) =>
                      text.endsWith("@") ? text.slice(0, -1) : text,
                    );
                    setTimeout(() => {
                      focusTextInput();
                    }, 300);
                  }
                }}
              />
            </Stack>
          )}
          {edittingIndex === -1 && showPromptSuggestions ? (
            <Stack
              ref={promptLibraryRef}
              layout="column"
              fill="popup"
              fullWidth
              position="absolute"
              padding="3"
              gapY="3"
              overflow="hidden"
              bordered
              antialiased
              line="slateLight"
              edges="start"
              shadow="lg"
              fitHeight
              className="dark:border-white/[15%] rounded-[18px] bottom-full"
            >
              <PromptCombobox
                onApply={(event) => {
                  selectPrompt(event);
                  setIsPromptLibraryOpen(false);
                }}
                orgPrompts={orgPrompts}
                onEscape={({ reset } = {}) => {
                  setIsPromptLibraryOpen(false);
                  focusTextInput();
                }}
                onPreview={(event) => {
                  setSelectedPrompt(event);
                  setIsOpen(true);
                }}
              />
            </Stack>
          ) : null}
          <GrowingTextArea
            ref={textInputRef}
            disabled={inert}
            onHeightChange={(event, { rowHeight }) => {
              const current = textInputRef.current;
              if (!current) return;
              const style = window.getComputedStyle(current);
              const amount =
                parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
              const borderHeight =
                parseFloat(style.borderTopWidth) +
                parseFloat(style.borderBottomWidth);
              const contentHeight =
                style.boxSizing === "border-box"
                  ? event - amount - borderHeight
                  : event;
              setIsInputMultiline(
                (rowHeight > 0 ? contentHeight / rowHeight : 0) >= 2.5,
              );
            }}
            onFocus={() => {
              onNotification?.(false);
              setIsTextInputFocused(true);
            }}
            onBlur={() => {
              setIsTextInputFocused(false);
            }}
            onPaste={async (event) => {
              if (
                Array.from(event.clipboardData.items).find(
                  (clipboardDataItem) =>
                    clipboardDataItem.type === "text/plain",
                )
              ) {
                const list = event.clipboardData.getData("text/plain");
                if (list.length > 16e3) {
                  event.preventDefault();
                  event.stopPropagation();
                  handleAttachmentsParsed([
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
                if (!isChatFeatureEnabled("uploadDocument", chatFeatures)) {
                  toast.error(
                    i18n._({
                      id: "Om34YK" /* File upload is not allowed */,
                    }),
                  );
                  return;
                }
                try {
                  setDraftAttachments(
                    [
                      ...a_2,
                      ...(await Promise.all(
                        Array.from(event.clipboardData.files).map((file) =>
                          fileToAttachment(file, {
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
                  const message = error.message;
                  toast.error(
                    i18n._({
                      id: "Uhcg5w" /* Error: {errorMessage} */,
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
              if (!event.isComposing && event.keyCode !== 229) {
                if (
                  event.key === "Enter" &&
                  (event.metaKey || event.ctrlKey) &&
                  !event.shiftKey
                ) {
                  event.preventDefault();
                  handleThemedButtonClick();
                  return;
                }
                if (
                  event.key === "Enter" &&
                  event.altKey &&
                  edittingIndex > -1
                ) {
                  saveEditedMessage({
                    edittingIndex,
                    content,
                    attachmentFiles: a_2,
                    regenerate: false,
                  });
                  return;
                }
                if (event.key === "Enter" && enterToSend && !event.shiftKey) {
                  event.preventDefault();
                  handleThemedButtonClick();
                  return;
                }
                if (event.key === "ArrowUp" && !isMissing && !loading) {
                  event.preventDefault();
                  handleEditMessage(
                    messages.findLastIndex(
                      (message) => message.role === "user",
                    ),
                  );
                  return;
                }
                if (event.key === "Escape" && edittingIndex > -1) {
                  event.preventDefault();
                  cancelEditing();
                  return;
                }
                if (event.key === "Escape" && character) {
                  event.preventDefault();
                  setCharacter(null);
                  return;
                }
                if (event.key === "Escape" && fallbackCharacter && isNewChat) {
                  event.preventDefault();
                  onNewChatRequested();
                  return;
                }
                if (event.key === "Escape" && isCharacterListOpen) {
                  event.preventDefault();
                  setIsCharacterListOpen(false);
                  return;
                }
                if (event.key === "Escape" && isOutputSettingsOpen) {
                  event.preventDefault();
                  setIsOutputSettingsOpen(false);
                  return;
                }
                if (event.key === "Escape" && loading && !content) {
                  event.preventDefault();
                  handleThemedButtonClick2();
                  return;
                }
                if (event.key === "Tab" && content && acceptAutocomplete()) {
                  event.preventDefault();
                }
              }
            }}
            id="chat-input-textbox"
            autoFocus={!sidebarOpen && isWideViewport()}
            value={content}
            dir="auto"
            onChange={(event) => {
              const inputValue = event.target.value || "";
              if (inputValue === "/" && edittingIndex === -1) {
                setIsOutputSettingsOpen(true);
              }
              if (
                isChatFeatureEnabledResult &&
                (inputValue.endsWith(" @") || inputValue === "@") &&
                edittingIndex === -1
              ) {
                setIsCharacterListOpen(true);
              }
              handleMessageContentUpdate(inputValue);
            }}
            placeholder={
              isTextInputFocused
                ? isChatFeatureEnabled("commandK", chatFeatures)
                  ? isChatFeatureEnabledResult
                    ? i18n._({
                        id: "GxaPa_" /* Type "@" to mention an AI agent */,
                      })
                    : i18n._({
                        id: "Kfz6IH" /* Type "/" for menu */,
                      })
                  : i18n._({
                      id: "CVVC-5" /* Enter your message... */,
                    })
                : isWideViewport()
                  ? i18n._({
                      id: "gBJdgA" /* Press "/" to focus input */,
                    })
                  : i18n._({
                      id: "CVVC-5" /* Enter your message... */,
                    })
            }
            data-element-id="chat-input-textbox"
            tone="gray"
            hint="slate"
            rounded="md"
            fullWidth
            font="normal"
            fixedSize
            fill="clear"
            block
            noBorder
            p="3"
            className={joinClassNames(
              "relative min-h-[36px] main-chat-input focus:ring-0 max-h-[500px] unicode-plaintext",
              {
                small: "sm:text-sm sm:leading-5",
                medium: "text-base leading-6",
                large: "text-lg",
                extra: "text-xl",
                "2extra": "text-2xl",
              }[fontSize] || "",
            )}
            maxLength={maxLength}
            maxRows={10}
          />
        </Stack>
      </div>
    </Stack>
  );
}
