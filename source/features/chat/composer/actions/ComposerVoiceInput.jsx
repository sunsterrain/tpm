import { VoiceInputButton } from "../VoiceInputButton.jsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import { composerActionButtonClasses } from "../composerActionButtonClasses.js";
import { trackPinnedAction } from "./trackPinnedAction.js";

/** Dictate into the message box. */
export function ComposerVoiceInput({ loading, hiddenInputActions, dialogs, draft }) {
  const {
    draftContent,
    isSendWaitingRef,
    voiceAutoSend,
    handleMessageContentUpdate,
    textInputRef,
    focusTextInput,
    ensureReadyToSend,
    appendReplyAndSubmit,
    editingIndex,
    renderShortcut,
  } = draft;
  return (
    <VoiceInputButton
      onCompleted={(transcript, options) => {
        const combinedText = (draftContent || "") + transcript;
        if (!isSendWaitingRef.current && combinedText) {
          if (!voiceAutoSend || loading || options?.preventAutoSend) {
            handleMessageContentUpdate(combinedText);
            setTimeout(() => {
              if (textInputRef.current) {
                focusTextInput(true);
                textInputRef.current.setSelectionRange(
                  combinedText.length,
                  combinedText.length,
                  "forward",
                );
              }
            }, 300);
          } else {
            if (!ensureReadyToSend()) return;
            appendReplyAndSubmit(combinedText);
          }
        }
      }}
      className={joinClassNames(
        editingIndex !== -1
          ? "hidden sm:flex"
          : hiddenInputActions.includes("voice-input")
            ? "hidden"
            : null,
        composerActionButtonClasses.default,
      )}
      setOpen={dialogs.voiceInput.setOpen}
      open={dialogs.voiceInput.isOpen}
      shortcut={renderShortcut("openVoiceInput")}
      onTrack={() => trackPinnedAction("voice-input")}
    />
  );
}
