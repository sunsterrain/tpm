import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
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
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { RedSmallNote } from "../components/common/RedSmallNote.jsx";
import { Button } from "../components/ui/Button.jsx";
import { HiddenInput } from "../components/common/HiddenInput.jsx";
export function WhisperRecorderDownloadLinkView({
  onTextAvailable,
  onCancel,
  openAIAPIKey,
  startRecordOnMount,
  transcribeService,
}) {
  let [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [href, setHref] = React.useState(null),
    [text, setText] = React.useState(""),
    [state, setState] = React.useState(null),
    { i18n } = useLingui(),
    ref = React.useRef(null),
    ref2 = React.useRef(null),
    ref3 = React.useRef(true),
    inputRef = React.useRef(null),
    chatRuntimeContext = useChatRuntimeContext(),
    { getProviderSettingsByID } = ProviderSettingsHook(),
    [groqAPIKey] = useGroqAPIKey(),
    [whisperPrompt] = useWhisperPrompt(""),
    [groqWhisperPrompt] = useGroqWhisperPrompt(""),
    [groqWhisperModel] = useGroqWhisperModel("whisper-large-v3"),
    whisperEndpoint =
      getProviderSettingsByID("openai")?.whisperEndpoint ||
      "https://api.openai.com/v1/audio/transcriptions",
    [azureWhisperAPIKey, setAzureWhisperAPIKey] = useAzureWhisperAPIKey(""),
    [azureWhisperEndpoint, setAzureWhisperEndpoint] =
      useAzureWhisperEndpoint(""),
    [azureWhisperPrompt, setAzureWhisperPrompt] = useAzureWhisperPrompt("");
  React.useEffect(() => {
    ref3.current = true;
    return () => {
      ref3.current = false;
    };
  }, []);
  MountEffectHook(() => {
    (async () => {
      await callback();
      startRecordOnMount && callback2();
    })();
  });
  React.useEffect(
    () => () => {
      callback3();
    },
    [],
  );
  let callback = async () => {
    await import("../Recorder.js");
  };
  function callback2() {
    setState("");
    if (
      transcribeService !== speechRecognitionProviders.OPENAI_WHISPER ||
      openAIAPIKey ||
      (chatRuntimeContext.serverHostConfig?.managed &&
        chatRuntimeContext.serverHostConfig?.externalAuthConfig?.type !==
          "setapp")
    ) {
      if (window.navigator.mediaDevices) {
        setFlag(true);
        window.navigator.mediaDevices
          .getUserMedia({
            audio: true,
            video: false,
          })
          .then(function (result) {
            let audioContext = new AudioContext();
            ref2.current = result;
            let value = audioContext.createMediaStreamSource(result);
            ref.current = new window.WebAudioRecorder(value, {
              workerDir: "/lib/audio-recorder/js/",
              encoding: "mp3",
              numChannels: 2,
              onEncoderLoading: function (value2, value3) {
                console.log("Loading " + value3 + " encoder...");
              },
              onEncoderLoaded: function (value2, value3) {
                console.log(value3 + " encoder loaded");
              },
            });
            ref.current.onComplete = function (value2, value3) {
              (console.log("Encoding complete"), ref3.current)
                ? el(value3, ref.current.encoding)
                : console.log("not mounted, canceling");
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
            id: "-IoUcJ",
          }),
        );
    } else
      setState(
        CoreI18n._({
          id: "1H-Sc2",
        }),
      );
  }
  function callback3() {
    if (!ref2.current) {
      setState(
        CoreI18n._({
          id: "fWsBTs",
        }),
      );
      setFlag(false);
      return;
    }
    ref2.current.getAudioTracks()[0].stop();
    ref.current.finishRecording();
    setFlag(false);
  }
  async function el(blob, value, value2) {
    setFlag2(true);
    let text2 =
        transcribeService === speechRecognitionProviders.GROQ_WHISPER
          ? groqWhisperModel
          : "whisper-1",
      value3 =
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
        let value4 =
            blob instanceof File
              ? blob
              : new File([blob], `input.${value || "mp3"}`, {
                  type: blob?.type || "audio/mpeg",
                }),
          { errorMessage, blobKey } = await uploadChatFile({
            file: value4,
            temporary: true,
          });
        if (!blobKey || errorMessage) {
          setState(errorMessage || i18n._(messageFWsBTs));
          setFlag2(false);
          let objectUrl = URL.createObjectURL(blob);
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
            model: text2,
            prompt: value3,
          }),
        });
      } else {
        let formData = new FormData();
        formData.append("file", blob, blob.name || "input.mp3");
        transcribeService !== speechRecognitionProviders.AZURE_WHISPER &&
          formData.append("model", text2);
        value3 && formData.append("prompt", value3);
        if (transcribeService === speechRecognitionProviders.AZURE_WHISPER) {
          if (!azureWhisperEndpoint || !azureWhisperAPIKey)
            throw Error(
              CoreI18n._({
                id: "9jE74n",
              }),
            );
          if (!azureWhisperEndpoint.startsWith("https://"))
            throw Error(
              CoreI18n._({
                id: "cTxEen",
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
        let data = await fetchResult.json();
        setState(
          data.userMessage || data.error?.message || i18n._(messageFWsBTs),
        );
        setFlag2(false);
        let objectUrl = URL.createObjectURL(blob);
        setHref(objectUrl);
        return;
      }
      if (!fetchResult.ok) {
        setState(i18n._(messageFWsBTs));
        setFlag2(false);
        let objectUrl = URL.createObjectURL(blob);
        setHref(objectUrl);
        return;
      }
      let data2 = await fetchResult.json();
      if (onTextAvailable) onTextAvailable(data2.text, value2);
      else {
        setText(data2.text);
        setFlag2(false);
      }
    } catch (error) {
      console.error(error);
      setState(i18n._(messageFWsBTs));
      setFlag2(false);
      setHref(URL.createObjectURL(blob));
    }
  }
  return (
    <Stack
      layout="column"
      align="center"
      justify="center"
      gap="4"
      fullWidth
      padding="2"
    >
      {flag2 || text ? null : flag ? (
        <div className="text-gray-500 text-lg font-light p-4">
          <Stack
            textAlign="center"
            my="2"
            position="relative"
            className="isolate"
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
            <div className="rounded-full bg-gray-300 dark:bg-zinc-600 dark:hover:bg-zinc-500 p-6 inline-flex items-center justify-center transition-all hover:bg-gray-200 space-x-2">
              <MicrophoneIcon className="w-8 h-8 animate-listening" />
            </div>
          </Stack>
          <div className=" animate-listening">
            <Trans id="95r17U" />
          </div>
          <RecordingView />
        </div>
      ) : (
        <Stack
          className="text-gray-500"
          textSize="sm"
          padding="4"
          textAlign="center"
        >
          {transcribeService === speechRecognitionProviders.GROQ_WHISPER ? (
            <Trans id="NpzMnQ" />
          ) : transcribeService === speechRecognitionProviders.AZURE_WHISPER ? (
            <Trans id="h3L8-6" />
          ) : (
            <Trans id="mWkeNy" />
          )}
        </Stack>
      )}
      {flag2 ? (
        <Stack
          className="text-gray-500"
          textSize="lg"
          extraClassName="font-light"
          padding="4"
          layout="row"
          align="center"
          justify="center"
          gap="2"
        >
          <LoadingSpinner />
          <span>
            <Trans id="fp5rKh" />
          </span>
        </Stack>
      ) : null}
      {text ? (
        <Stack
          textAlign="start"
          py="2"
          px="4"
          className="bg-gray-100"
          rounded="md"
          extraClassName="max-w-lg"
        >
          {text}
        </Stack>
      ) : null}
      {state ? <RedSmallNote>{state}</RedSmallNote> : null}
      {href && (
        <a
          data-element-id="whisper-recorder-download-link"
          href={href}
          download={true}
          className="text-blue-500 cursor-pointer hover:underline disabled:no-underline disabled:cursor-default flex items-center space-x-1"
        >
          <DownloadIcon size={16} />
          <span>
            <Trans id="uOcnoU" />
          </span>
        </a>
      )}
      <Stack layout="row" align="center" justify="center" gap="2" wrapItems>
        {flag ? (
          <ReactJsxRuntime.Fragment>
            <Button
              data-element-id="whisper-recorder-finish-button"
              variant="danger"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="2"
              focusRing
              scale="base"
              padding="md"
              onClick={() => {
                callback3();
              }}
              autoFocus={true}
              data-autofocus={true}
            >
              <StopSquareIcon className="w-4 h-4" />
              <span>
                <Trans id="JmZ_-d" />
              </span>
            </Button>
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
              className="border-transparent shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:ring-gray-500 disabled:bg-gray-400"
              onClick={onCancel}
            >
              <TrashIcon className="w-4 h-4" />
              <span>
                <Trans id="dEgA5A" />
              </span>
            </Button>
          </ReactJsxRuntime.Fragment>
        ) : flag2 ? null : (
          <Button
            data-element-id="whisper-recorder-start-button"
            variant="primary"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="2"
            focusRing
            scale="base"
            padding="md"
            onClick={() => {
              setText("");
              setHref(null);
              callback2();
            }}
            autoFocus={true}
            data-autofocus={true}
          >
            <CircleSolidIcon className="w-4 h-4" />
            <span>
              {text || href
                ? CoreI18n._({
                    id: "GyaNUA",
                  })
                : CoreI18n._({
                    id: "w80YWM",
                  })}
            </span>
          </Button>
        )}
      </Stack>
      {!flag2 && !flag && (
        <div>
          <Trans
            id="mp5yqd"
            components={{
              0: (
                <Button
                  data-element-id="whisper-recorder-upload-button"
                  variant="link"
                  cursor="pointer"
                  disabledCursor
                  className="disabled:no-underline"
                  onClick={() => inputRef.current?.click()}
                  disabled={flag || flag2}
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
                let blob = event.target.files[0];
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
    </Stack>
  );
}
