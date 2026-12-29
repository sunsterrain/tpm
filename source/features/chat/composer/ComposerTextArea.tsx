import { ComposerTextAreaFrame } from "./ComposerTextAreaElements.tsx";
import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useComposerTools,
  useMessageActions,
  useChatPanels,
} from "./context/composerContexts.ts";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { isWideViewport } from "../../../shared/utils/browser.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { i18n } from "@lingui/core";
import { PromptCombobox } from "./PromptCombobox.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { ComboboxPopup } from "../ui/ComboboxPopup.tsx";
import { ChatInputTextboxText } from "./ComposerTextAreaElements.tsx";
import { InlineAgentLabel } from "./InlineAgentLabel.tsx";
import { OutputSettingsPopup } from "./OutputSettingsPopup.tsx";
import { AgentListPopup } from "./AgentListPopup.tsx";
import { handleComposerPaste } from "./handleComposerPaste.ts";
import { handleComposerKeyDown } from "./handleComposerKeyDown.ts";

const fontSizes: Record<string, any> = {
  small: "sm:text-sm sm:leading-5",
  medium: "text-base leading-6",
  large: "text-lg",
  extra: "text-xl",
  "2extra": "text-2xl",
};

export function ComposerTextArea() {
  const {
    allowChangeModel,
    chatFeatures,
    orgForcedCharacter,
    orgModelSettings,
    orgPrompts,
    systemCharacters,
    systemModels,
    canPickCharacters,
    fontSize,
  } = useWorkspaceOptions();
  const { onNewChatRequested, onNotification, sidebarOpen } = useChatPageActions();
  const { messages, loading, isNewChat } = useChatSession();
  const { character, setCharacter, fallbackCharacter, modelInfo, handleComposerSelection } =
    useComposerModel();
  const {
    draftContent,
    handleMessageContentUpdate,
    hasDraftContent,
    editingIndex,
    draftAttachments,
    setDraftAttachments,
    addDraftAttachments,
    maxLength,
    submitMessage,
    saveEditedMessage,
    cancelEditing,
    stopGenerators,
    selectPrompt,
    selectNextPlaceholder,
    setSelectedPrompt,
    textInputRef,
    focusTextInput,
    isTextInputFocused,
    setIsTextInputFocused,
    setIsInputMultiline,
    enterToSend,
    renderShortcut,
    inert,
  } = useComposerDraft();
  const {
    hiddenInputActions,
    setHiddenInputActions,
    enableBackgroundMode,
    setEnableBackgroundMode,
    enableKB,
    setKnowledgeBaseEnabled,
    canUseOwnKeys,
    canToggleThinking,
    supportedReasoningEfforts,
    activeThinkingOptions,
    updateThinkingOptions,
    promptLibraryRef,
    characterListRef,
    outputSettingsMenuRef,
    isOutputSettingsOpen,
    setIsOutputSettingsOpen,
    hasOutputSettings,
  } = useComposerTools();
  const { startEditingMessage } = useMessageActions();
  const { dialogs } = useChatPanels();

  return (
    <Stack fullWidth opacity={inert ? "half" : undefined} grayscale={inert} inert={inert}>
      {character ? <InlineAgentLabel character={character} setCharacter={setCharacter} /> : null}
      <div>
        <ComposerTextAreaFrame
          data-element-id="chat-input-textbox-container"
          editing={editingIndex > -1}
        >
          {editingIndex === -1 && isOutputSettingsOpen ? (
            <OutputSettingsPopup
              outputSettingsMenuRef={outputSettingsMenuRef}
              setIsOutputSettingsOpen={setIsOutputSettingsOpen}
              handleMessageContentUpdate={handleMessageContentUpdate}
              focusTextInput={focusTextInput}
              handleComposerSelection={handleComposerSelection}
              systemCharacters={systemCharacters}
              orgPrompts={orgPrompts}
              systemModels={systemModels}
              orgModelSettings={orgModelSettings}
              allowChangeModel={allowChangeModel}
              fallbackCharacter={fallbackCharacter}
              chatFeatures={chatFeatures}
              orgForcedCharacter={orgForcedCharacter}
              hasOutputSettings={hasOutputSettings}
              hiddenInputActions={hiddenInputActions}
              setHiddenInputActions={setHiddenInputActions}
              canUseOwnKeys={canUseOwnKeys}
              canToggleThinking={canToggleThinking}
              modelInfo={modelInfo}
              enableKB={enableKB}
              setKnowledgeBaseEnabled={setKnowledgeBaseEnabled}
              activeThinkingOptions={activeThinkingOptions}
              supportedReasoningEfforts={supportedReasoningEfforts}
              updateThinkingOptions={updateThinkingOptions}
              enableBackgroundMode={enableBackgroundMode}
              setEnableBackgroundMode={setEnableBackgroundMode}
              renderShortcut={renderShortcut}
            />
          ) : null}
          {editingIndex === -1 && dialogs.agentList.isOpen && (
            <AgentListPopup
              characterListRef={characterListRef}
              systemCharacters={systemCharacters}
              dialogs={dialogs}
              focusTextInput={focusTextInput}
              fallbackCharacter={fallbackCharacter}
              setCharacter={setCharacter}
              handleMessageContentUpdate={handleMessageContentUpdate}
            />
          )}
          {editingIndex === -1 && dialogs.promptLibrary.isOpen ? (
            <ComboboxPopup ref={promptLibraryRef}>
              <PromptCombobox
                onApply={(event) => {
                  selectPrompt(event);
                  dialogs.promptLibrary.setOpen(false);
                }}
                orgPrompts={orgPrompts}
                onEscape={({ reset } = {}) => {
                  dialogs.promptLibrary.setOpen(false);
                  focusTextInput();
                }}
                onPreview={(event) => {
                  setSelectedPrompt(event);
                  dialogs.promptPreview.setOpen(true);
                }}
              />
            </ComboboxPopup>
          ) : null}
          <ChatInputTextboxText
            ref={textInputRef}
            disabled={inert}
            onHeightChange={(event, { rowHeight }) => {
              const textArea = textInputRef.current;
              if (!textArea) return;
              const style = window.getComputedStyle(textArea);
              const verticalPadding =
                parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
              const borderHeight =
                parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
              const contentHeight =
                style.boxSizing === "border-box" ? event - verticalPadding - borderHeight : event;
              setIsInputMultiline((rowHeight > 0 ? contentHeight / rowHeight : 0) >= 2.5);
            }}
            onFocus={() => {
              onNotification?.(false);
              setIsTextInputFocused(true);
            }}
            onBlur={() => {
              setIsTextInputFocused(false);
            }}
            onPaste={(event) =>
              handleComposerPaste(
                { addDraftAttachments, chatFeatures, setDraftAttachments, draftAttachments },
                event,
              )
            }
            onKeyDown={(event) =>
              handleComposerKeyDown(
                {
                  submitMessage,
                  editingIndex,
                  saveEditedMessage,
                  draftContent,
                  draftAttachments,
                  enterToSend,
                  hasDraftContent,
                  loading,
                  startEditingMessage,
                  messages,
                  cancelEditing,
                  character,
                  setCharacter,
                  fallbackCharacter,
                  isNewChat,
                  onNewChatRequested,
                  dialogs,
                  isOutputSettingsOpen,
                  setIsOutputSettingsOpen,
                  stopGenerators,
                  selectNextPlaceholder,
                },
                event,
              )
            }
            id="chat-input-textbox"
            autoFocus={!sidebarOpen && isWideViewport()}
            value={draftContent}
            dir="auto"
            onChange={(event) => {
              const inputValue = event.target.value || "";
              if (inputValue === "/" && editingIndex === -1) {
                setIsOutputSettingsOpen(true);
              }
              if (
                canPickCharacters &&
                (inputValue.endsWith(" @") || inputValue === "@") &&
                editingIndex === -1
              ) {
                dialogs.agentList.setOpen(true);
              }
              handleMessageContentUpdate(inputValue);
            }}
            placeholder={
              isTextInputFocused
                ? isChatFeatureEnabled("commandK", chatFeatures)
                  ? canPickCharacters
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
            focusRing="0"
            position="relative"
            minHeight="36px"
            maxHeight="500px"
            className={joinClassNames(
              "main-chat-input unicode-plaintext",
              fontSizes[fontSize] || "",
            )}
            maxLength={maxLength}
            maxRows={10}
          />
        </ComposerTextAreaFrame>
      </div>
    </Stack>
  );
}
