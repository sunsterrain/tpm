import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import {
  StopSquareIcon,
  TrashSolidIcon,
  CircleSolidIcon,
} from "../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { RecordingActionButton } from "./ui/RecordingActionButton.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface WhisperRecorderActionsProps {
  isRecording: boolean;
  stopRecording: () => void;
  onCancel?: MouseEventHandler<HTMLButtonElement>;
  isTranscribing: boolean;
  setTranscript: Dispatch<SetStateAction<string>>;
  setRecordingURL: (value: null) => void;
  startRecording: () => void;
  transcript: string;
  recordingURL: string;
}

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
}: WhisperRecorderActionsProps) {
  return (
    <CenteredRow gap="2" wrapItems>
      {isRecording ? (
        <>
          <ActionButton
            icon={<StopSquareIcon className="w-4 h-4" />}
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
            <Trans id="JmZ_-d" /* Finish */ />
          </ActionButton>
          <RecordingActionButton
            icon={<TrashSolidIcon className="w-4 h-4" />}
            data-element-id="whisper-recorder-cancel-button"
            onClick={onCancel}
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </RecordingActionButton>
        </>
      ) : isTranscribing ? null : (
        <ActionButton
          icon={<CircleSolidIcon className="w-4 h-4" />}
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
          {transcript || recordingURL
            ? CoreI18n._({
                id: "GyaNUA" /* Record Again */,
              })
            : CoreI18n._({
                id: "w80YWM" /* Record */,
              })}
        </ActionButton>
      )}
    </CenteredRow>
  );
}
