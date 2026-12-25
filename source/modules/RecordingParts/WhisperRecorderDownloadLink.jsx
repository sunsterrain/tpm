import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useEffect, useRef, useState } from "react";
import {
  useGroqAPIKey,
  useWhisperPrompt,
  useGroqWhisperPrompt,
  useGroqWhisperModel,
  useAzureWhisperAPIKey,
  useAzureWhisperEndpoint,
  useAzureWhisperPrompt,
  messageFWsBTs,
  RecordingView,
} from "../Recording.jsx";
import { DownloadIcon } from "../Dialog.jsx";
import {
  MicrophoneIcon,
  StopSquareIcon,
  TrashIcon,
  CircleSolidIcon,
} from "../icons/ReactIconsLargeSolidPack.jsx";
import {
  speechRecognitionProviders,
  isChatFeatureEnabled,
  uploadChatFile,
} from "../ChatUtilities.jsx";
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { RedSmallNote } from "../components/common/RedSmallNote.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { HiddenInput } from "../components/common/HiddenInput.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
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
  const [text, setText] = useState("");
  const [state, setState] = useState(null);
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
    await import("../Recorder.js");
  };
  function startRecording() {
    setState("");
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
                el(blob, ref.current.encoding);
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
        setState(
          CoreI18n._({
            id: "-IoUcJ" /* Sorry, audio input is not yet supported on your device/browser. */,
          }),
        );
    } else
      setState(
        CoreI18n._({
          id: "1H-Sc2" /* Audio input with OpenAI Whisper requires an OpenAI API Key. Please enter an OpenAI API Key... */,
        }),
      );
  }
  function stopRecording() {
    if (!streamRef.current) {
      setState(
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
  async function el(blob, encoding, transcriptOptions) {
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
          setState(errorMessage || i18n._(messageFWsBTs));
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
        setState(
          responseData.userMessage ||
            responseData.error?.message ||
            i18n._(messageFWsBTs),
        );
        setShowCenteredRow(false);
        const objectUrl = URL.createObjectURL(blob);
        setHref(objectUrl);
        return;
      }
      if (!fetchResult.ok) {
        setState(i18n._(messageFWsBTs));
        setShowCenteredRow(false);
        const objectUrl = URL.createObjectURL(blob);
        setHref(objectUrl);
        return;
      }
      const responseData = await fetchResult.json();
      if (onTextAvailable)
        onTextAvailable(responseData.text, transcriptOptions);
      else {
        setText(responseData.text);
        setShowCenteredRow(false);
      }
    } catch (error) {
      console.error(error);
      setState(i18n._(messageFWsBTs));
      setShowCenteredRow(false);
      setHref(URL.createObjectURL(blob));
    }
  }
  return (
    <Column align="center" justify="center" gap="4" fullWidth padding="2">
      {showCenteredRow || text ? null : isRecording ? (
        <Box
          padding="4"
          textSize="lg"
          tone="captionGray"
          className="font-light"
        >
          <Stack
            textAlign="center"
            my="2"
            position="relative"
            isolate
            padding="1"
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full absolute top-0 start-0 z-[-1] text-red-500"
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
            <Stack
              layout="inline"
              align="center"
              justify="center"
              padding="6"
              rounded="full"
              spaceX="2"
              transition="all"
              className="bg-gray-300 dark:bg-zinc-600 dark:hover:bg-zinc-500 hover:bg-gray-200"
            >
              <MicrophoneIcon className="w-8 h-8 animate-listening" />
            </Stack>
          </Stack>
          <div className=" animate-listening">
            <Trans id="95r17U" /* Listening... */ />
          </div>
          <RecordingView />
        </Box>
      ) : (
        <Stack tone="captionGray" textSize="sm" padding="4" textAlign="center">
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
        </Stack>
      )}
      {showCenteredRow ? (
        <CenteredRow
          tone="captionGray"
          textSize="lg"
          extraClassName="font-light"
          padding="4"
          gap="2"
        >
          <LoadingSpinner />
          <span>
            <Trans id="fp5rKh" /* Transcribing... */ />
          </span>
        </CenteredRow>
      ) : null}
      {text ? (
        <Stack
          textAlign="start"
          py="2"
          px="4"
          fill="grayMist"
          rounded="md"
          extraClassName="max-w-lg"
        >
          {text}
        </Stack>
      ) : null}
      {state ? <RedSmallNote>{state}</RedSmallNote> : null}
      {href && (
        <Anchor
          data-element-id="whisper-recorder-download-link"
          href={href}
          download={true}
          layout="row"
          tone="accentLight"
          cursor="pointer"
          underlineOnHover
          className="disabled:no-underline disabled:cursor-default space-x-1"
        >
          <DownloadIcon size={16} />
          <span>
            <Trans id="uOcnoU" /* Download your recording */ />
          </span>
        </Anchor>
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
            <Button
              data-element-id="whisper-recorder-cancel-button"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="2"
              focusRing
              scale="base"
              padding="md"
              border
              tone="white"
              line="transparent"
              shadow="sm"
              hoverFill="grayDeep"
              focusRingColor="gray"
              disabledFill="gray"
              className="bg-gray-600"
              onClick={onCancel}
            >
              <TrashIcon className="w-4 h-4" />
              <span>
                <Trans id="dEgA5A" /* Cancel */ />
              </span>
            </Button>
          </>
        ) : showCenteredRow ? null : (
          <ActionButton
            data-element-id="whisper-recorder-start-button"
            gap="2"
            scale="base"
            onClick={() => {
              setText("");
              setHref(null);
              startRecording();
            }}
            autoFocus={true}
            data-autofocus={true}
          >
            <CircleSolidIcon className="w-4 h-4" />
            <span>
              {text || href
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
              setState("");
              try {
                const blob = event.target.files[0];
                el(blob, null, {
                  preventAutoSend: true,
                });
              } catch (error) {
                console.error(error);
                setState(i18n._(messageFWsBTs));
              }
            }}
          />
        </div>
      )}
    </Column>
  );
}
