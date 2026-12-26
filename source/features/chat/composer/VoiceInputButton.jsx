import { ComposerIconButton } from "../../../shared/ui/buttons/ComposerIconButton.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { MicrophoneIcon } from "../../../shared/icons/MicrophoneIcon.jsx";
import { Recording } from "../../speech/Recording.jsx";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { i18n } from "@lingui/core";

export function VoiceInputButton({ onCompleted, hidden, open, setOpen, shortcut, onTrack }) {
  return (
    <>
      <ComposerIconButton
        type="button"
        aria-label={i18n._({
          id: "gPuz_0" /* Voice input */,
        })}
        onClick={() => {
          setOpen(true);
          onTrack?.();
        }}
        data-element-id="voice-input-button"
        hidden={hidden}
        {...tooltip(
          i18n._({
            id: "eFYnxX" /* Send audio messages{0} */,
            values: {
              0: shortcut ? ` (${shortcut})` : "",
            },
          }),
        )}
      >
        <MicrophoneIcon size="5" />
      </ComposerIconButton>
      <AppDialog
        data-element-id="voice-input-options-dialog"
        open={open}
        setOpen={setOpen}
        showCloseButton={false}
        draggable={true}
      >
        <Recording
          onTextAvailable={(event, options) => {
            setOpen(false);
            onCompleted?.(event, options);
          }}
          onCancel={() => setOpen(false)}
        />
      </AppDialog>
    </>
  );
}
