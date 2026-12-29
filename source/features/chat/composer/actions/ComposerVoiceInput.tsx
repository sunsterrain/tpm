import { VoiceInputButton } from "../VoiceInputButton.tsx";
import { trackPinnedAction } from "./trackPinnedAction.ts";

interface ComposerVoiceInputProps {
  loading: boolean;
  hiddenInputActions: string[];
  dialogs: {
    [k: string]: {
      isOpen: any;
      setOpen: (nextOpen: boolean | ((wasOpen: boolean) => boolean)) => void;
    };
  };
  draft: any;
}

/** Dictate into the message box. */
export function ComposerVoiceInput({
  loading,
  hiddenInputActions,
  dialogs,
  draft,
}: ComposerVoiceInputProps) {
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
      hidden={
        editingIndex !== -1
          ? "onSmallScreens"
          : hiddenInputActions.includes("voice-input")
            ? "always"
            : undefined
      }
      setOpen={dialogs.voiceInput.setOpen}
      open={dialogs.voiceInput.isOpen}
      shortcut={renderShortcut("openVoiceInput")}
      onTrack={() => trackPinnedAction("voice-input")}
    />
  );
}
