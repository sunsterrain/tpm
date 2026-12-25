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
import { DownloadIcon } from "../../shared/ui/Dialog.jsx";
import {
  MicrophoneIcon,
  StopSquareIcon,
  TrashIcon,
  CircleSolidIcon,
} from "../../shared/icons/ReactIconsLargeSolidPack.js";
import { speechRecognitionProviders } from "../settings/settingsDefaults.js";
import { uploadChatFile } from "../attachments/attachmentUploads.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { useProviders } from "../providers/useProviders.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { RedSmallNote } from "../../shared/ui/common/RedSmallNote.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { HiddenInput } from "../../shared/ui/common/HiddenInput.jsx";
import { RecordingActionButton } from "../../shared/ui/buttons/RecordingActionButton.jsx";
import { RecordingControlPill } from "../../shared/ui/layout/RecordingControlPill.jsx";
import {
  ListeningCard,
  ListeningColumn,
  RecorderButtonFrame,
  RecorderHint,
  RecorderLevelRing,
  TranscribingRow,
  TranscriptBox,
  WhisperRecorderDownloadLinkFrame,
} from "./WhisperRecorderDownloadLinkElements.jsx";

export function WhisperRecorderDownloadLink({
  onTextAvailable,
  onCancel,
  openAIAPIKey,
  startRecordOnMount,
  transcribeService,
}) {
  const [isRecording, setIsRecording] = useState(false);
  const [showCenteredRow, setShowCenteredRow] = useState(false);
  const [href, setHref] = useState(null);
  const [transcript, setTranscript] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const { i18n } = useLingui();
  const ref = useRef(null);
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
  const [azureWhisperEndpoint, setAzureWhisperEndpoint] =
    useAzureWhisperEndpoint("");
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
        chatRuntimeContext.serverHostConfig?.externalAuthConfig?.type !==
          "setapp")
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
            const mediaStreamSource =
              audioContext.createMediaStreamSource(result);
            ref.current = new window.WebAudioRecorder(mediaStreamSource, {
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
            ref.current.onComplete = function (recorder, blob) {
              console.log("Encoding complete");
              if (isMountedRef.current) {
                handleDownload(blob, ref.current.encoding);
              } else {
                console.log("not mounted, canceling");
              }
            };
            ref.current.setOptions({
              timeLimit: 120,
              encodeAfterRecord: true,
              ogg: {
                quality: 0.5,
              },
              mp3: {
                bitRate: 160,
              },
            });
            ref.current.startRecording();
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
    ref.current.finishRecording();
    setIsRecording(false);
  }
  async function handleDownload(blob, encoding, transcriptOptions) {
    setShowCenteredRow(true);
    const groqWhisperModel2 =
      transcribeService === speechRecognitionProviders.GROQ_WHISPER
        ? groqWhisperModel
        : "whisper-1";
    const whisperPrompt2 =
      transcribeService === speechRecognitionProviders.OPENAI_WHISPER
        ? whisperPrompt
        : transcribeService === speechRecognitionProviders.GROQ_WHISPER
          ? groqWhisperPrompt
          : azureWhisperPrompt;
    try {
      let fetchResult;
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
        const blob2 =
          blob instanceof File
            ? blob
            : new File([blob], `input.${encoding || "mp3"}`, {
                type: blob?.type || "audio/mpeg",
              });
        const { errorMessage, blobKey } = await uploadChatFile({
          file: blob2,
          temporary: true,
        });
        if (!blobKey || errorMessage) {
          setErrorMessage(errorMessage || i18n._(somethingWentWrongMessage));
          setShowCenteredRow(false);
          const objectUrl = URL.createObjectURL(blob);
          setHref(objectUrl);
          return;
        }
        fetchResult = await fetch("/api/hosted-users/audio", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            transcribeService,
            blobKey,
            model: groqWhisperModel2,
            prompt: whisperPrompt2,
          }),
        });
      } else {
        const formData = new FormData();
        formData.append("file", blob, blob.name || "input.mp3");
        if (transcribeService !== speechRecognitionProviders.AZURE_WHISPER) {
          formData.append("model", groqWhisperModel2);
        }
        if (whisperPrompt2) {
          formData.append("prompt", whisperPrompt2);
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
          fetchResult = await fetch(azureWhisperEndpoint, {
            method: "POST",
            headers: {
              "api-key": azureWhisperAPIKey,
            },
            body: formData,
          });
        } else
          fetchResult = await fetch(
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
      if (fetchResult.status >= 400) {
        const responseData = await fetchResult.json();
        setErrorMessage(
          responseData.userMessage ||
            responseData.error?.message ||
            i18n._(somethingWentWrongMessage),
        );
        setShowCenteredRow(false);
        const objectUrl = URL.createObjectURL(blob);
        setHref(objectUrl);
        return;
      }
      if (!fetchResult.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setShowCenteredRow(false);
        const objectUrl = URL.createObjectURL(blob);
        setHref(objectUrl);
        return;
      }
      const responseData = await fetchResult.json();
      if (onTextAvailable)
        onTextAvailable(responseData.text, transcriptOptions);
      else {
        setTranscript(responseData.text);
        setShowCenteredRow(false);
      }
    } catch (error) {
      console.error(error);
      setErrorMessage(i18n._(somethingWentWrongMessage));
      setShowCenteredRow(false);
      setHref(URL.createObjectURL(blob));
    }
  }
  return (
    <ListeningColumn>
      {showCenteredRow || transcript ? null : isRecording ? (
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
              <MicrophoneIcon className="w-8 h-8 animate-listening" />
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
      {showCenteredRow ? (
        <TranscribingRow>
          <LoadingSpinner />
          <span>
            <Trans id="fp5rKh" /* Transcribing... */ />
          </span>
        </TranscribingRow>
      ) : null}
      {transcript ? <TranscriptBox>{transcript}</TranscriptBox> : null}
      {errorMessage ? <RedSmallNote>{errorMessage}</RedSmallNote> : null}
      {href && (
        <WhisperRecorderDownloadLinkFrame
          data-element-id="whisper-recorder-download-link"
          href={href}
          download={true}
        >
          <DownloadIcon size={16} />
          <span>
            <Trans id="uOcnoU" /* Download your recording */ />
          </span>
        </WhisperRecorderDownloadLinkFrame>
      )}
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
              <TrashIcon className="w-4 h-4" />
              <span>
                <Trans id="dEgA5A" /* Cancel */ />
              </span>
            </RecordingActionButton>
          </>
        ) : showCenteredRow ? null : (
          <ActionButton
            data-element-id="whisper-recorder-start-button"
            gap="2"
            scale="base"
            onClick={() => {
              setTranscript("");
              setHref(null);
              startRecording();
            }}
            autoFocus={true}
            data-autofocus={true}
          >
            <CircleSolidIcon className="w-4 h-4" />
            <span>
              {transcript || href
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
      {!showCenteredRow && !isRecording && (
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
                  disabled={isRecording || showCenteredRow}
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
