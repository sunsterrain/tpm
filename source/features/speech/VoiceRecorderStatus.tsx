import type { ComponentProps, MouseEventHandler } from "react";

import { RecordingControlPill } from "./ui/RecordingControlPill.tsx";
import {
  MicrophoneSolidIcon,
  StopSquareIcon,
  TrashSolidIcon,
  CircleSolidIcon,
} from "../../shared/icons/libraryIcons.ts";

import { Trans } from "@lingui/react";
import { VoiceLanguageSelectView } from "./RecordingControls.tsx";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { RecordingActionButton } from "./ui/RecordingActionButton.tsx";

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
      <div className="text-center my-2">
        <RecordingControlPill data-element-id="voice-recording-icon-indicator">
          <MicrophoneSolidIcon className={"w-8 h-8 " + (isListening ? "animate-listening" : "")} />
        </RecordingControlPill>
        {isListening ? (
          <div
            className="text-base my-2 whitespace-nowrap animate-listening"
            data-element-id="voice-recording-text-indicator"
          >
            <Trans id="Listening..." />
          </div>
        ) : null}
      </div>
      {isRecognitionUnavailable ? (
        <div className="my-2 text-red-500 font-semibold text-center">
          <Trans id="Sorry, your browser/device does not support Speech-to-Text API. Please select another Speech-to-Text service." />
        </div>
      ) : (
        <div>
          <div className="my-4 px-2 max-w-[250px] mx-auto">
            <VoiceLanguageSelectView />
          </div>
          {isListening ? (
            <StartTalkingCard>
              {interimText || finalText ? (
                <div>{interimText || finalText}</div>
              ) : (
                <div className="text-gray-500 italic">
                  <Trans id="Start talking..." />
                </div>
              )}
            </StartTalkingCard>
          ) : null}
          <div className="flex items-center justify-center gap-2">
            {isListening ? (
              <>
                <ActionButton
                  icon={<StopSquareIcon className="w-4 h-4" />}
                  data-element-id="finish-voice-record-button"
                  variant="danger"
                  className="gap-2"
                  scale="base"
                  onClick={() => {
                    stopListening(false);
                  }}
                  autoFocus={true}
                  data-autofocus={true}
                >
                  <Trans id="Finish" />
                </ActionButton>
                <RecordingActionButton
                  icon={<TrashSolidIcon className="w-4 h-4" />}
                  data-element-id="cancel-voice-record-button"
                  onClick={() => stopListening(true)}
                >
                  <Trans id="Cancel" />
                </RecordingActionButton>
              </>
            ) : (
              <div className="text-center my-2">
                <ActionButton
                  icon={<CircleSolidIcon className="w-4 h-4" />}
                  data-element-id="voice-recorder-start-button"
                  onClick={startListening}
                  className="gap-2"
                  scale="base"
                  autoFocus={true}
                  data-autofocus={true}
                >
                  <Trans id="Record" />
                </ActionButton>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StartTalkingCard(props: ComponentProps<"div">) {
  return (
    <div
      className="border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 p-2 rounded-md text-sm my-4 border whitespace-pre-line"
      {...props}
    />
  );
}
