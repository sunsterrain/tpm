import { Stack } from "../../shared/ui/Stack.jsx";
import { RecordingControlPill } from "./ui/RecordingControlPill.jsx";
import { MicrophoneSolidIcon } from "../../shared/icons/MicrophoneSolidIcon.jsx";
import { StopSquareIcon } from "../../shared/icons/StopSquareIcon.jsx";
import { TrashSolidIcon } from "../../shared/icons/TrashSolidIcon.jsx";
import { CircleSolidIcon } from "../../shared/icons/CircleSolidIcon.jsx";
import {
  VoiceRecordingTextIndicatorCard,
  VoiceInputUnsupportedNote,
  VoiceLanguageArea,
  StartTalkingCard,
} from "./VoiceRecordingIconIndicatorViewElements.jsx";
import { Trans } from "@lingui/react";
import { VoiceLanguageSelectView } from "./RecordingControls.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { RecordingActionButton } from "./ui/RecordingActionButton.jsx";

export function VoiceRecorderStatus({
  isListening,
  isRecognitionUnavailable,
  interimText,
  finalText,
  stopListening,
  startListening,
}) {
  return (
    <div>
      <Stack textAlign="center" my="2">
        <RecordingControlPill data-element-id="voice-recording-icon-indicator">
          <MicrophoneSolidIcon className={"w-8 h-8 " + (isListening ? "animate-listening" : "")} />
        </RecordingControlPill>
        {isListening ? (
          <VoiceRecordingTextIndicatorCard data-element-id="voice-recording-text-indicator">
            <Trans id="95r17U" /* Listening... */ />
          </VoiceRecordingTextIndicatorCard>
        ) : null}
      </Stack>
      {isRecognitionUnavailable ? (
        <VoiceInputUnsupportedNote>
          <Trans
            id="04ofk2" /* Sorry, your browser/device does not support Speech-to-Text API. Please select another Spee... */
          />
        </VoiceInputUnsupportedNote>
      ) : (
        <div>
          <VoiceLanguageArea>
            <VoiceLanguageSelectView />
          </VoiceLanguageArea>
          {isListening ? (
            <StartTalkingCard>
              {interimText || finalText ? (
                <div>{interimText || finalText}</div>
              ) : (
                <div className="italic text-gray-500">
                  <Trans id="hYlkID" /* Start talking... */ />
                </div>
              )}
            </StartTalkingCard>
          ) : null}
          <CenteredRow gap="2">
            {isListening ? (
              <>
                <ActionButton
                  data-element-id="finish-voice-record-button"
                  variant="danger"
                  gap="2"
                  scale="base"
                  onClick={() => {
                    stopListening(false);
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
                  data-element-id="cancel-voice-record-button"
                  onClick={() => stopListening(true)}
                >
                  <TrashSolidIcon className="w-4 h-4" />
                  <span>
                    <Trans id="dEgA5A" /* Cancel */ />
                  </span>
                </RecordingActionButton>
              </>
            ) : (
              <Stack textAlign="center" my="2">
                <ActionButton
                  data-element-id="voice-recorder-start-button"
                  onClick={startListening}
                  gap="2"
                  scale="base"
                  autoFocus={true}
                  data-autofocus={true}
                >
                  <CircleSolidIcon className="w-4 h-4" />
                  <span>
                    <Trans id="w80YWM" /* Record */ />
                  </span>
                </ActionButton>
              </Stack>
            )}
          </CenteredRow>
        </div>
      )}
    </div>
  );
}
