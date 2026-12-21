import { MicrophoneIcon } from "../icons/MicrophoneIcon.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "../ChatPage.jsx";
import { Recording } from "../Recording.jsx";
import { AppDialog } from "../Dialog.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
export function VoiceInputButtonView({
  onCompleted,
  className,
  open,
  setOpen,
  shortcut,
  onTrack,
}) {
  return (
    <ReactJsxRuntime.Fragment>
      <button
        type="button"
        aria-label={i18n._({
          id: "gPuz_0",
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
        data-tooltip-content={i18n._({
          id: "eFYnxX",
          values: {
            0: shortcut ? ` (${shortcut})` : "",
          },
        })}
        data-tooltip-id="global"
      >
        <MicrophoneIcon className={joinClassNames("w-5 h-5")} />
      </button>
      <AppDialog
        data-element-id="voice-input-options-dialog"
        open={open}
        setOpen={setOpen}
        showCloseButton={false}
        draggable={true}
      >
        <Recording
          onTextAvailable={(event, value) => {
            setOpen(false);
            onCompleted?.(event, value);
          }}
          onCancel={() => setOpen(false)}
        />
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  );
}
