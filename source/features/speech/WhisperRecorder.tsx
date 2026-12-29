import { WhisperRecorderActions } from "./WhisperRecorderActions.tsx";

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
    <div className="flex flex-col items-center justify-center gap-4 w-full p-2">
      {isTranscribing || transcript ? null : isRecording ? (
        <div className="p-4 text-lg text-gray-500 font-light">
          <div className="text-center my-2 relative isolate p-1">
            <svg
              className="w-full h-full absolute top-0 start-0 z-[-1] text-red-500"
              viewBox="0 0 100 100"
            >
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
            </svg>
            <RecordingControlPill>
              <MicrophoneSolidIcon className="w-8 h-8 animate-listening" />
            </RecordingControlPill>
          </div>
          <div className="animate-listening">
            <Trans id="Listening..." />
          </div>
          <RecordingCountdown />
        </div>
      ) : (
        <div className="text-gray-500 text-sm p-4 text-center">
          {transcribeService === speechRecognitionProviders.GROQ_WHISPER ? (
            <Trans id="Click Record to start recording audio. Text transcription will be provided by Groq's Whisper API." />
          ) : transcribeService === speechRecognitionProviders.AZURE_WHISPER ? (
            <Trans id="Click Record to start recording audio. Text transcription will be provided by Azure's Whisper API." />
          ) : (
            <Trans id="Click Record to start recording audio. Text transcription will be provided by OpenAI's Whisper API." />
          )}
        </div>
      )}
      {isTranscribing ? (
        <div className="flex items-center justify-center text-gray-500 text-lg font-light p-4 gap-2">
          <LoadingSpinner />
          <span>
            <Trans id="Transcribing..." />
          </span>
        </div>
      ) : null}
      {transcript ? (
        <div className="text-start py-2 px-4 bg-gray-100 rounded-md max-w-lg">{transcript}</div>
      ) : null}
      {errorMessage ? <div className="text-sm text-red-500">{errorMessage}</div> : null}
      {recordingURL && (
        <a
          className="flex items-center text-blue-500 cursor-pointer hover:underline disabled:no-underline disabled:cursor-default space-x-1"
          data-element-id="whisper-recorder-download-link"
          href={recordingURL}
          download={true}
        >
          <DownloadFilledIcon size={16} />
          <span>
            <Trans id="Download your recording" />
          </span>
        </a>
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
            id="or <0>Upload an audio file</0>"
            components={{
              0: (
                <LinkButton
                  data-element-id="whisper-recorder-upload-button"
                  className="cursor-pointer disabled:cursor-default disabled:no-underline"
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
    </div>
  );
}
