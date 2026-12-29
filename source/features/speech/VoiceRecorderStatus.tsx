import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { RecordingControlPill } from "./ui/RecordingControlPill.tsx";
import {
  MicrophoneSolidIcon,
  StopSquareIcon,
  TrashSolidIcon,
  CircleSolidIcon,
} from "../../shared/icons/libraryIcons.ts";
import {
  VoiceRecordingTextIndicatorCard,
  VoiceInputUnsupportedNote,
  VoiceLanguageArea,
  StartTalkingCard,
} from "./VoiceRecordingIconIndicatorViewElements.tsx";
import { Trans } from "@lingui/react";
import { VoiceLanguageSelectView } from "./RecordingControls.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { RecordingActionButton } from "./ui/RecordingActionButton.tsx";
import type { MouseEventHandler } from "react";

interface VoiceRecorderStatusProps {
  isListening: boolean;
  isRecognitionUnavailable: boolean;
  interimText: string;
  finalText: string;
  stopListening: (isCancelled: boolean) => void;
  startListening: MouseEventHandler<HTMLButtonElement>;
}

export function VoiceRecorderStatus({
  isListening,
  isRecognitionUnavailable,
  interimText,
  finalText,
  stopListening,
  startListening,
}: VoiceRecorderStatusProps) {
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
                <Box tone="captionGray" italic>
                  <Trans id="hYlkID" /* Start talking... */ />
                </Box>
              )}
            </StartTalkingCard>
          ) : null}
          <CenteredRow gap="2">
            {isListening ? (
              <>
                <ActionButton
                  icon={<StopSquareIcon className="w-4 h-4" />}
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
                  <Trans id="JmZ_-d" /* Finish */ />
                </ActionButton>
                <RecordingActionButton
                  icon={<TrashSolidIcon className="w-4 h-4" />}
                  data-element-id="cancel-voice-record-button"
                  onClick={() => stopListening(true)}
                >
                  <Trans id="dEgA5A" /* Cancel */ />
                </RecordingActionButton>
              </>
            ) : (
              <Stack textAlign="center" my="2">
                <ActionButton
                  icon={<CircleSolidIcon className="w-4 h-4" />}
                  data-element-id="voice-recorder-start-button"
                  onClick={startListening}
                  gap="2"
                  scale="base"
                  autoFocus={true}
                  data-autofocus={true}
                >
                  <Trans id="w80YWM" /* Record */ />
                </ActionButton>
              </Stack>
            )}
          </CenteredRow>
        </div>
      )}
    </div>
  );
}
