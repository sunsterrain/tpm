import { Box } from "../../shared/ui/Box.tsx";
import { WhisperRecorderActions } from "./WhisperRecorderActions.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { RecordingCountdown } from "./RecordingControls.tsx";
import { DownloadFilledIcon } from "../../shared/icons/DownloadFilledIcon.tsx";
import { MicrophoneSolidIcon } from "../../shared/icons/libraryIcons.ts";

import { speechRecognitionProviders } from "../settings/settingsDefaults.ts";
import { useProviders } from "../providers/useProviders.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.tsx";

import { RecordingControlPill } from "./ui/RecordingControlPill.tsx";
import {
  ListeningCard,
  ListeningColumn,
  RecorderButtonFrame,
  RecorderHint,
  RecorderLevelRing,
  TranscribingRow,
  TranscriptBox,
  WhisperRecorderFrame,
} from "./WhisperRecorderElements.tsx";
import { useWhisperRecording } from "./useWhisperRecording.ts";
import type { MouseEventHandler } from "react";

interface WhisperRecorderProps {
  onTextAvailable?: (event: any[] | string, options?: any) => void;
  onCancel?: MouseEventHandler<HTMLButtonElement>;
  openAIAPIKey: boolean;
  startRecordOnMount: boolean;
  transcribeService: string;
}

export function WhisperRecorder({
  onTextAvailable,
  onCancel,
  openAIAPIKey,
  startRecordOnMount,
  transcribeService,
}: WhisperRecorderProps) {
  const { i18n }: any = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const { getProviderSettingsByID } = useProviders();
  const {
    isRecording,
    isTranscribing,
    recordingURL,
    setRecordingURL,
    transcript,
    setTranscript,
    errorMessage,
    setErrorMessage,
    inputRef,
    startRecording,
    stopRecording,
    transcribeRecording,
  }: any = useWhisperRecording({
    getProviderSettingsByID,
    startRecordOnMount,
    transcribeService,
    openAIAPIKey,
    chatRuntimeContext,
    i18n,
    onTextAvailable: onTextAvailable as any,
  });
  return (
    <ListeningColumn>
      {isTranscribing || transcript ? null : isRecording ? (
        <ListeningCard>
          <RecorderButtonFrame>
            <RecorderLevelRing viewBox="0 0 100 100">
              <circle
                cx={50}
                cy={50}
                r={45}
                fill="none"
                stroke="currentColor"
                strokeWidth={5}
                strokeDashoffset="282.6"
                transform="rotate(-90 50 50)"
              >
                <animate
                  attributeName="stroke-dasharray"
                  values="0,282.6;282.6,0"
                  dur="120s"
                  repeatCount={1}
                />
              </circle>
            </RecorderLevelRing>
            <RecordingControlPill>
              <MicrophoneSolidIcon className="w-8 h-8 animate-listening" />
            </RecordingControlPill>
          </RecorderButtonFrame>
          <Box animate="listening">
            <Trans id="95r17U" /* Listening... */ />
          </Box>
          <RecordingCountdown />
        </ListeningCard>
      ) : (
        <RecorderHint>
          {transcribeService === speechRecognitionProviders.GROQ_WHISPER ? (
            <Trans
              id="NpzMnQ" /* Click Record to start recording audio. Text transcription will be provided by Groq's Whisp... */
            />
          ) : transcribeService === speechRecognitionProviders.AZURE_WHISPER ? (
            <Trans
              id="h3L8-6" /* Click Record to start recording audio. Text transcription will be provided by Azure's Whis... */
            />
          ) : (
            <Trans
              id="mWkeNy" /* Click Record to start recording audio. Text transcription will be provided by OpenAI's Whi... */
            />
          )}
        </RecorderHint>
      )}
      {isTranscribing ? (
        <TranscribingRow>
          <LoadingSpinner />
          <span>
            <Trans id="fp5rKh" /* Transcribing... */ />
          </span>
        </TranscribingRow>
      ) : null}
      {transcript ? <TranscriptBox>{transcript}</TranscriptBox> : null}
      {errorMessage ? (
        <Text as="div" scale="sm" tone="error">
          {errorMessage}
        </Text>
      ) : null}
      {recordingURL && (
        <WhisperRecorderFrame
          data-element-id="whisper-recorder-download-link"
          href={recordingURL}
          download={true}
        >
          <DownloadFilledIcon size={16} />
          <span>
            <Trans id="uOcnoU" /* Download your recording */ />
          </span>
        </WhisperRecorderFrame>
      )}
      <WhisperRecorderActions
        isRecording={isRecording}
        stopRecording={stopRecording}
        onCancel={onCancel}
        isTranscribing={isTranscribing}
        setTranscript={setTranscript}
        setRecordingURL={setRecordingURL}
        startRecording={startRecording}
        transcript={transcript}
        recordingURL={recordingURL}
      />
      {!isTranscribing && !isRecording && (
        <div>
          <Trans
            id="mp5yqd"
            /* or <0>Upload an audio file</0> */ components={{
              0: (
                <LinkButton
                  data-element-id="whisper-recorder-upload-button"
                  cursor="pointer"
                  disabledCursor
                  disabledDecoration="no-underline"
                  onClick={() => inputRef.current?.click()}
                  disabled={isRecording || isTranscribing}
                />
              ),
            }}
          />
          <HiddenInput
            data-element-id="whisper-recorder-file-input"
            ref={inputRef}
            type="file"
            accept=".flac,.mp3,.mp4,.mpeg,.mpga,.m4a,.ogg,.wav,.webm"
            onChange={(event) => {
              setErrorMessage("");
              try {
                const blob = event.target.files![0];
                transcribeRecording(blob, null, {
                  preventAutoSend: true,
                });
              } catch (error) {
                console.error(error);
                setErrorMessage(i18n._(somethingWentWrongMessage));
              }
            }}
          />
        </div>
      )}
    </ListeningColumn>
  );
}
