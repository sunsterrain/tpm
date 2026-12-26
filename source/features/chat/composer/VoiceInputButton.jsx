import { tooltip } from "../../../shared/ui/tooltip.js";
import { MicrophoneIcon } from "../../../shared/icons/MicrophoneIcon.jsx";
import { Recording } from "../../speech/Recording.jsx";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { i18n } from "@lingui/core";

export function VoiceInputButton({
  onCompleted,
  className,
  open,
  setOpen,
  shortcut,
  onTrack,
}) {
  return (
    <>
      <button
        type="button"
        aria-label={i18n._({
          id: "gPuz_0" /* Voice input */,
        })}
        onClick={() => {
          setOpen(true);
          onTrack?.();
        }}
        data-element-id="voice-input-button"
        className={joinClassNames(
          className ||
            "rounded-md py-1 px-1 flex items-center justify-center transition-all space-x-2 shrink-0 text-gray-500 hover:text-gray-900 dark:hover:text-white",
        )}
        {...tooltip(
          i18n._({
            id: "eFYnxX" /* Send audio messages{0} */,
            values: {
              0: shortcut ? ` (${shortcut})` : "",
            },
          }),
        )}
      >
        <MicrophoneIcon className="w-5 h-5" />
      </button>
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
