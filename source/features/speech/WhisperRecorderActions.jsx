import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { StopSquareIcon } from "../../shared/icons/StopSquareIcon.jsx";
import { Trans } from "@lingui/react";
import { RecordingActionButton } from "./ui/RecordingActionButton.jsx";
import { TrashSolidIcon } from "../../shared/icons/TrashSolidIcon.jsx";
import { CircleSolidIcon } from "../../shared/icons/CircleSolidIcon.jsx";
import { i18n as CoreI18n } from "@lingui/core";

export function WhisperRecorderActions({
  isRecording,
  stopRecording,
  onCancel,
  isTranscribing,
  setTranscript,
  setRecordingURL,
  startRecording,
  transcript,
  recordingURL,
}) {
  return (
    <CenteredRow gap="2" wrapItems>
      {isRecording ? (
        <>
          <ActionButton
            data-element-id="whisper-recorder-finish-button"
            variant="danger"
            gap="2"
            scale="base"
            onClick={() => {
              stopRecording();
            }}
            autoFocus={true}
            data-autofocus={true}
          >
            <StopSquareIcon className="w-4 h-4" />
            <span>
              <Trans id="JmZ_-d" /* Finish */ />
            </span>
          </ActionButton>
          <RecordingActionButton
            data-element-id="whisper-recorder-cancel-button"
            onClick={onCancel}
          >
            <TrashSolidIcon className="w-4 h-4" />
            <span>
              <Trans id="dEgA5A" /* Cancel */ />
            </span>
          </RecordingActionButton>
        </>
      ) : isTranscribing ? null : (
        <ActionButton
          data-element-id="whisper-recorder-start-button"
          gap="2"
          scale="base"
          onClick={() => {
            setTranscript("");
            setRecordingURL(null);
            startRecording();
          }}
          autoFocus={true}
          data-autofocus={true}
        >
          <CircleSolidIcon className="w-4 h-4" />
          <span>
            {transcript || recordingURL
              ? CoreI18n._({
                  id: "GyaNUA" /* Record Again */,
                })
              : CoreI18n._({
                  id: "w80YWM" /* Record */,
                })}
          </span>
        </ActionButton>
      )}
    </CenteredRow>
  );
}
