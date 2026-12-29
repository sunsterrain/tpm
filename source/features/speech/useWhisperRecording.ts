import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import type { I18n } from "@lingui/core";
import { useState, useRef, useEffect } from "react";
import {
  useGroqAPIKey,
  useWhisperPrompt,
  useGroqWhisperPrompt,
  useGroqWhisperModel,
  useAzureWhisperAPIKey,
  useAzureWhisperEndpoint,
  useAzureWhisperPrompt,
} from "./speechPreferences.ts";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { speechRecognitionProviders } from "../settings/settingsDefaults.ts";
import { i18n as CoreI18n } from "@lingui/core";
import { createRecordingTranscriber } from "./createRecordingTranscriber.ts";

/** Records the microphone and sends the recording to the chosen Whisper service. */
export function useWhisperRecording({
  getProviderSettingsByID,
  startRecordOnMount,
  transcribeService,
  openAIAPIKey,
  chatRuntimeContext,
  i18n,
  onTextAvailable,
}: {
  getProviderSettingsByID: (providerID: string) => any;
  startRecordOnMount: boolean;
  transcribeService: string;
  openAIAPIKey: boolean;
  chatRuntimeContext: ChatRuntime;
  i18n: I18n;
  onTextAvailable: () => void;
}) {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordingURL, setRecordingURL] = useState<string | null>(null);
  const [transcript, setTranscript] = useState("");
  const [errorMessage, setErrorMessage] = useState<any>(null);
  const recorderRef = useRef<any>(null);
  const streamRef = useRef<any>(null);
  const isMountedRef = useRef(true);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [groqAPIKey] = useGroqAPIKey();
  const [whisperPrompt] = useWhisperPrompt("");
  const [groqWhisperPrompt] = useGroqWhisperPrompt("");
  const [groqWhisperModel] = useGroqWhisperModel("whisper-large-v3");
  const whisperEndpoint =
    getProviderSettingsByID("openai")?.whisperEndpoint ||
    "https://api.openai.com/v1/audio/transcriptions";
  const [azureWhisperAPIKey, setAzureWhisperAPIKey] = useAzureWhisperAPIKey("");
  const [azureWhisperEndpoint, setAzureWhisperEndpoint] = useAzureWhisperEndpoint("");
  const [azureWhisperPrompt, setAzureWhisperPrompt] = useAzureWhisperPrompt("");
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);
  useMountEffect(() => {
    (async () => {
      await loadRecorder();
      if (startRecordOnMount) {
        startRecording();
      }
    })();
  });
  useEffect(
    () => () => {
      stopRecording();
    },
    [],
  );
  const loadRecorder = async () => {
    await import("./Recorder.ts");
  };
  function startRecording() {
    setErrorMessage("");
    if (
      transcribeService !== speechRecognitionProviders.OPENAI_WHISPER ||
      openAIAPIKey ||
      (chatRuntimeContext.serverHostConfig?.managed &&
        chatRuntimeContext.serverHostConfig?.externalAuthConfig?.type !== "setapp")
    ) {
      if (window.navigator.mediaDevices) {
        setIsRecording(true);
        window.navigator.mediaDevices
          .getUserMedia({
            audio: true,
            video: false,
          })
          .then(function (result) {
            const audioContext = new AudioContext();
            streamRef.current = result;
            const mediaStreamSource = audioContext.createMediaStreamSource(result);
            recorderRef.current = new window.WebAudioRecorder(mediaStreamSource, {
              workerDir: "/lib/audio-recorder/js/",
              encoding: "mp3",
              numChannels: 2,
              onEncoderLoading: function (recorder: any, encoderName: string) {
                console.log("Loading " + encoderName + " encoder...");
              },
              onEncoderLoaded: function (recorder: any, encoderName: string) {
                console.log(encoderName + " encoder loaded");
              },
            });
            recorderRef.current.onComplete = function (recorder: any, blob: Blob) {
              console.log("Encoding complete");
              if (isMountedRef.current) {
                transcribeRecording(blob, recorderRef.current.encoding);
              } else {
                console.log("not mounted, canceling");
              }
            };
            recorderRef.current.setOptions({
              timeLimit: 120,
              encodeAfterRecord: true,
              ogg: {
                quality: 0.5,
              },
              mp3: {
                bitRate: 160,
              },
            });
            recorderRef.current.startRecording();
            console.log("Recording started");
          })
          .catch(function (error) {
            console.log(error);
          });
      } else
        setErrorMessage(
          CoreI18n._({
            id: "-IoUcJ" /* Sorry, audio input is not yet supported on your device/browser. */,
          }),
        );
    } else
      setErrorMessage(
        CoreI18n._({
          id: "1H-Sc2" /* Audio input with OpenAI Whisper requires an OpenAI API Key. Please enter an OpenAI API Key... */,
        }),
      );
  }
  function stopRecording() {
    if (!streamRef.current) {
      setErrorMessage(
        CoreI18n._({
          id: "fWsBTs" /* Something went wrong. Please try again. */,
        }),
      );
      setIsRecording(false);
      return;
    }
    streamRef.current.getAudioTracks()[0].stop();
    recorderRef.current.finishRecording();
    setIsRecording(false);
  }
  const transcribeRecording = createRecordingTranscriber({
    setIsTranscribing,
    transcribeService,
    groqWhisperModel,
    whisperPrompt,
    groqWhisperPrompt,
    azureWhisperPrompt,
    chatRuntimeContext,
    setErrorMessage,
    i18n,
    setRecordingURL,
    azureWhisperEndpoint,
    azureWhisperAPIKey,
    whisperEndpoint,
    groqAPIKey,
    openAIAPIKey: openAIAPIKey as any,
    onTextAvailable,
    setTranscript,
  });
  return {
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
  };
}
