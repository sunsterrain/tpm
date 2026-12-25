import { WhisperRecorderActions } from "./WhisperRecorderActions.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { useEffect, useRef, useState } from "react";
import {
  useGroqAPIKey,
  useWhisperPrompt,
  useGroqWhisperPrompt,
  useGroqWhisperModel,
  useAzureWhisperAPIKey,
  useAzureWhisperEndpoint,
  useAzureWhisperPrompt,
} from "./speechPreferences.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { RecordingCountdown } from "./RecordingControls.jsx";
import { DownloadFilledIcon } from "../../shared/icons/DownloadFilledIcon.jsx";
import { MicrophoneSolidIcon } from "../../shared/icons/MicrophoneSolidIcon.jsx";

import { speechRecognitionProviders } from "../settings/settingsDefaults.js";
import { uploadChatFile } from "../attachments/attachmentUploads.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { useProviders } from "../providers/useProviders.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.jsx";

import { RecordingControlPill } from "./ui/RecordingControlPill.jsx";
import {
  ListeningCard,
  ListeningColumn,
  RecorderButtonFrame,
  RecorderHint,
  RecorderLevelRing,
  TranscribingRow,
  TranscriptBox,
  WhisperRecorderFrame,
} from "./WhisperRecorderElements.jsx";

export function WhisperRecorder({
  onTextAvailable,
  onCancel,
  openAIAPIKey,
  startRecordOnMount,
  transcribeService,
}) {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordingURL, setRecordingURL] = useState(null);
  const [transcript, setTranscript] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const { i18n } = useLingui();
  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const isMountedRef = useRef(true);
  const inputRef = useRef(null);
  const chatRuntimeContext = useChatRuntimeContext();
  const { getProviderSettingsByID } = useProviders();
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
    await import("./Recorder.js");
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
              onEncoderLoading: function (recorder, encoderName) {
                console.log("Loading " + encoderName + " encoder...");
              },
              onEncoderLoaded: function (recorder, encoderName) {
                console.log(encoderName + " encoder loaded");
              },
            });
            recorderRef.current.onComplete = function (recorder, blob) {
              console.log("Encoding complete");
              if (isMountedRef.current) {
                handleDownload(blob, recorderRef.current.encoding);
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
  async function handleDownload(blob, encoding, transcriptOptions) {
    setIsTranscribing(true);
    const activeGroqModel =
      transcribeService === speechRecognitionProviders.GROQ_WHISPER
        ? groqWhisperModel
        : "whisper-1";
    const activePrompt =
      transcribeService === speechRecognitionProviders.OPENAI_WHISPER
        ? whisperPrompt
        : transcribeService === speechRecognitionProviders.GROQ_WHISPER
          ? groqWhisperPrompt
          : azureWhisperPrompt;
    try {
      let response;
      if (
        (transcribeService === speechRecognitionProviders.OPENAI_WHISPER &&
          isChatFeatureEnabled(
            "useOpenAIWhisper",
            chatRuntimeContext.serverHostConfig?.chatFeatures,
          ) &&
          !chatRuntimeContext.serverHostConfig?.requireLicenseKey) ||
        (transcribeService === speechRecognitionProviders.GROQ_WHISPER &&
          chatRuntimeContext.serverHostConfig?.hasGroqAPIKey) ||
        (transcribeService === speechRecognitionProviders.AZURE_WHISPER &&
          chatRuntimeContext.serverHostConfig?.hasAzureWhisperAPIKey)
      ) {
        const audioFile =
          blob instanceof File
            ? blob
            : new File([blob], `input.${encoding || "mp3"}`, {
                type: blob?.type || "audio/mpeg",
              });
        const { errorMessage, blobKey } = await uploadChatFile({
          file: audioFile,
          temporary: true,
        });
        if (!blobKey || errorMessage) {
          setErrorMessage(errorMessage || i18n._(somethingWentWrongMessage));
          setIsTranscribing(false);
          const objectUrl = URL.createObjectURL(blob);
          setRecordingURL(objectUrl);
          return;
        }
        response = await fetch("/api/hosted-users/audio", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            transcribeService,
            blobKey,
            model: activeGroqModel,
            prompt: activePrompt,
          }),
        });
      } else {
        const formData = new FormData();
        formData.append("file", blob, blob.name || "input.mp3");
        if (transcribeService !== speechRecognitionProviders.AZURE_WHISPER) {
          formData.append("model", activeGroqModel);
        }
        if (activePrompt) {
          formData.append("prompt", activePrompt);
        }
        if (transcribeService === speechRecognitionProviders.AZURE_WHISPER) {
          if (!azureWhisperEndpoint || !azureWhisperAPIKey)
            throw Error(
              CoreI18n._({
                id: "9jE74n" /* Missing API endpoint or API key. */,
              }),
            );
          if (!azureWhisperEndpoint.startsWith("https://"))
            throw Error(
              CoreI18n._({
                id: "cTxEen" /* Invalid API endpoint. */,
              }),
            );
          response = await fetch(azureWhisperEndpoint, {
            method: "POST",
            headers: {
              "api-key": azureWhisperAPIKey,
            },
            body: formData,
          });
        } else
          response = await fetch(
            transcribeService === speechRecognitionProviders.GROQ_WHISPER
              ? "https://api.groq.com/openai/v1/audio/transcriptions"
              : whisperEndpoint,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${transcribeService === speechRecognitionProviders.GROQ_WHISPER ? groqAPIKey : openAIAPIKey}`,
              },
              body: formData,
            },
          );
      }
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(
          responseData.userMessage ||
            responseData.error?.message ||
            i18n._(somethingWentWrongMessage),
        );
        setIsTranscribing(false);
        const objectUrl = URL.createObjectURL(blob);
        setRecordingURL(objectUrl);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsTranscribing(false);
        const objectUrl = URL.createObjectURL(blob);
        setRecordingURL(objectUrl);
        return;
      }
      const responseData = await response.json();
      if (onTextAvailable) onTextAvailable(responseData.text, transcriptOptions);
      else {
        setTranscript(responseData.text);
        setIsTranscribing(false);
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(i18n._(somethingWentWrongMessage));
      setIsTranscribing(false);
      setRecordingURL(URL.createObjectURL(blob));
    }
  }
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
          <div className=" animate-listening">
            <Trans id="95r17U" /* Listening... */ />
          </div>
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
                  className="disabled:no-underline"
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
                const blob = event.target.files[0];
                handleDownload(blob, null, {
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
