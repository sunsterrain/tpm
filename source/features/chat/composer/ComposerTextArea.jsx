import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { saveBlob } from "../../../services/storage/ChatStorage.jsx";
import { fileToAttachment } from "../../attachments/AttachmentContentBuilders.js";
import { v4 as uuidv4 } from "uuid";
import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.js";
import { isWideViewport } from "../../../shared/utils/browser.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { ChatSearch } from "../search/ChatSearch.jsx";
import { AgentCombobox } from "../../agents/AgentCombobox.jsx";
import { PromptCombobox } from "./PromptCombobox.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { ComboboxPopup } from "../../../shared/ui/layout/ComboboxPopup.jsx";
import {
  ChatInputTextboxText,
  ChatSearchPopup,
  InlineCharacterLabel,
  TalkingTo00Row,
} from "./ComposerTextAreaElements.jsx";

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
  modelInfo,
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
  draftAttachments,
  handleThemedButtonClick,
  saveEditedMessage,
  content,
  enterToSend,
  hasDraftContent,
  loading,
  handleEditMessage,
  messages,
  cancelEditing,
  isNewChat,
  onNewChatRequested,
  stopGenerators,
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
        <InlineCharacterLabel data-element-id="inline-character-label">
          <TalkingTo00Row>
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
          </TalkingTo00Row>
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
        </InlineCharacterLabel>
      ) : null}
      <div>
        <Stack
          data-element-id="chat-input-textbox-container"
          fullWidth
          position="relative"
          className={joinClassNames(edittingIndex > -1 ? "editing" : "")}
        >
          {edittingIndex === -1 && isOutputSettingsOpen ? (
            <ChatSearchPopup ref={outputSettingsMenuRef}>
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
                  modelInfo?.backgroundSupported &&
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
            </ChatSearchPopup>
          ) : null}
          {edittingIndex === -1 && isCharacterListOpen && (
            <ComboboxPopup ref={characterListRef}>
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
            </ComboboxPopup>
          )}
          {edittingIndex === -1 && showPromptSuggestions ? (
            <ComboboxPopup ref={promptLibraryRef}>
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
            </ComboboxPopup>
          ) : null}
          <ChatInputTextboxText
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
                      ...draftAttachments,
                      ...(await Promise.all(
                        Array.from(event.clipboardData.files).map((file) =>
                          fileToAttachment(file, {
                            saveBlob: saveBlob,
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
                    attachmentFiles: draftAttachments,
                    regenerate: false,
                  });
                  return;
                }
                if (event.key === "Enter" && enterToSend && !event.shiftKey) {
                  event.preventDefault();
                  handleThemedButtonClick();
                  return;
                }
                if (event.key === "ArrowUp" && !hasDraftContent && !loading) {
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
                  stopGenerators();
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
