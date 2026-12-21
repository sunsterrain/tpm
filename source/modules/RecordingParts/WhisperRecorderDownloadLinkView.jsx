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
  j,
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
export function WhisperRecorderDownloadLinkView({
  onTextAvailable,
  onCancel,
  openAIAPIKey,
  startRecordOnMount,
  transcribeService,
}) {
  let [x, m] = React.useState(false),
    [L, A] = React.useState(false),
    [href, setHref] = React.useState(null),
    [T, I] = React.useState(""),
    [P, B] = React.useState(null),
    { i18n } = useLingui(),
    M = React.useRef(null),
    D = React.useRef(null),
    U = React.useRef(true),
    inputRef = React.useRef(null),
    W = useChatRuntimeContext(),
    { getProviderSettingsByID } = ProviderSettingsHook(),
    [groqAPIKey] = useGroqAPIKey(),
    [whisperPrompt] = useWhisperPrompt(""),
    [groqWhisperPrompt] = useGroqWhisperPrompt(""),
    [groqWhisperModel] = useGroqWhisperModel("whisper-large-v3"),
    V =
      getProviderSettingsByID("openai")?.whisperEndpoint ||
      "https://api.openai.com/v1/audio/transcriptions",
    [azureWhisperAPIKey, setAzureWhisperAPIKey] = useAzureWhisperAPIKey(""),
    [azureWhisperEndpoint, setAzureWhisperEndpoint] =
      useAzureWhisperEndpoint(""),
    [azureWhisperPrompt, setAzureWhisperPrompt] = useAzureWhisperPrompt("");
  React.useEffect(() => {
    U.current = true;
    return () => {
      U.current = false;
    };
  }, []);
  MountEffectHook(() => {
    (async () => {
      await et();
      startRecordOnMount && es();
    })();
  });
  React.useEffect(
    () => () => {
      ea();
    },
    [],
  );
  let et = async () => {
    await import("../Recorder.js");
  };
  function es() {
    B("");
    if (
      transcribeService !== speechRecognitionProviders.OPENAI_WHISPER ||
      openAIAPIKey ||
      (W.serverHostConfig?.managed &&
        W.serverHostConfig?.externalAuthConfig?.type !== "setapp")
    ) {
      if (window.navigator.mediaDevices) {
        m(true);
        window.navigator.mediaDevices
          .getUserMedia({
            audio: true,
            video: false,
          })
          .then(function (e) {
            let t = new AudioContext();
            D.current = e;
            let s = t.createMediaStreamSource(e);
            M.current = new window.WebAudioRecorder(s, {
              workerDir: "/lib/audio-recorder/js/",
              encoding: "mp3",
              numChannels: 2,
              onEncoderLoading: function (e, t) {
                console.log("Loading " + t + " encoder...");
              },
              onEncoderLoaded: function (e, t) {
                console.log(t + " encoder loaded");
              },
            });
            M.current.onComplete = function (e, t) {
              (console.log("Encoding complete"), U.current)
                ? el(t, M.current.encoding)
                : console.log("not mounted, canceling");
            };
            M.current.setOptions({
              timeLimit: 120,
              encodeAfterRecord: true,
              ogg: {
                quality: 0.5,
              },
              mp3: {
                bitRate: 160,
              },
            });
            M.current.startRecording();
            console.log("Recording started");
          })
          .catch(function (e) {
            console.log(e);
          });
      } else
        B(
          CoreI18n._({
            id: "-IoUcJ",
          }),
        );
    } else
      B(
        CoreI18n._({
          id: "1H-Sc2",
        }),
      );
  }
  function ea() {
    if (!D.current) {
      B(
        CoreI18n._({
          id: "fWsBTs",
        }),
      );
      m(false);
      return;
    }
    D.current.getAudioTracks()[0].stop();
    M.current.finishRecording();
    m(false);
  }
  async function el(e, t, s) {
    A(true);
    let l =
        transcribeService === speechRecognitionProviders.GROQ_WHISPER
          ? groqWhisperModel
          : "whisper-1",
      r =
        transcribeService === speechRecognitionProviders.OPENAI_WHISPER
          ? whisperPrompt
          : transcribeService === speechRecognitionProviders.GROQ_WHISPER
            ? groqWhisperPrompt
            : azureWhisperPrompt;
    try {
      let d;
      if (
        (transcribeService === speechRecognitionProviders.OPENAI_WHISPER &&
          isChatFeatureEnabled(
            "useOpenAIWhisper",
            W.serverHostConfig?.chatFeatures,
          ) &&
          !W.serverHostConfig?.requireLicenseKey) ||
        (transcribeService === speechRecognitionProviders.GROQ_WHISPER &&
          W.serverHostConfig?.hasGroqAPIKey) ||
        (transcribeService === speechRecognitionProviders.AZURE_WHISPER &&
          W.serverHostConfig?.hasAzureWhisperAPIKey)
      ) {
        let s =
            e instanceof File
              ? e
              : new File([e], `input.${t || "mp3"}`, {
                  type: e?.type || "audio/mpeg",
                }),
          { errorMessage, blobKey } = await uploadChatFile({
            file: s,
            temporary: true,
          });
        if (!blobKey || errorMessage) {
          B(errorMessage || i18n._(j));
          A(false);
          let t = URL.createObjectURL(e);
          setHref(t);
          return;
        }
        d = await fetch("/api/hosted-users/audio", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            transcribeService,
            blobKey,
            model: l,
            prompt: r,
          }),
        });
      } else {
        let formData = new FormData();
        formData.append("file", e, e.name || "input.mp3");
        transcribeService !== speechRecognitionProviders.AZURE_WHISPER &&
          formData.append("model", l);
        r && formData.append("prompt", r);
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
          d = await fetch(azureWhisperEndpoint, {
            method: "POST",
            headers: {
              "api-key": azureWhisperAPIKey,
            },
            body: formData,
          });
        } else
          d = await fetch(
            transcribeService === speechRecognitionProviders.GROQ_WHISPER
              ? "https://api.groq.com/openai/v1/audio/transcriptions"
              : V,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${transcribeService === speechRecognitionProviders.GROQ_WHISPER ? groqAPIKey : openAIAPIKey}`,
              },
              body: formData,
            },
          );
      }
      if (d.status >= 400) {
        let t = await d.json();
        B(t.userMessage || t.error?.message || i18n._(j));
        A(false);
        let s = URL.createObjectURL(e);
        setHref(s);
        return;
      }
      if (!d.ok) {
        B(i18n._(j));
        A(false);
        let t = URL.createObjectURL(e);
        setHref(t);
        return;
      }
      let o = await d.json();
      if (onTextAvailable) onTextAvailable(o.text, s);
      else {
        I(o.text);
        A(false);
      }
    } catch (error) {
      console.error(error);
      B(i18n._(j));
      A(false);
      setHref(URL.createObjectURL(e));
    }
  }
  return (
    <div className="p-2 w-full flex items-center justify-center flex-col gap-4">
      {L || T ? null : x ? (
        <div className="text-gray-500 text-lg font-light p-4">
          <div className="text-center my-2 relative isolate p-1">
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
          </div>
          <div className=" animate-listening">
            <Trans id="95r17U" />
          </div>
          <RecordingView />
        </div>
      ) : (
        <div className="text-gray-500 text-sm p-4 text-center">
          {transcribeService === speechRecognitionProviders.GROQ_WHISPER ? (
            <Trans id="NpzMnQ" />
          ) : transcribeService === speechRecognitionProviders.AZURE_WHISPER ? (
            <Trans id="h3L8-6" />
          ) : (
            <Trans id="mWkeNy" />
          )}
        </div>
      )}
      {L ? (
        <div className="text-gray-500 text-lg font-light p-4 flex items-center justify-center gap-2">
          <LoadingSpinner />
          <span>
            <Trans id="fp5rKh" />
          </span>
        </div>
      ) : null}
      {T ? (
        <div className="text-start py-2 px-4 bg-gray-100 rounded-md max-w-lg">
          {T}
        </div>
      ) : null}
      {P ? <div className="text-red-500 text-sm">{P}</div> : null}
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
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {x ? (
          <ReactJsxRuntime.Fragment>
            <button
              data-element-id="whisper-recorder-finish-button"
              className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
              onClick={() => {
                ea();
              }}
              autoFocus={true}
              data-autofocus={true}
            >
              <StopSquareIcon className="w-4 h-4" />
              <span>
                <Trans id="JmZ_-d" />
              </span>
            </button>
            <button
              data-element-id="whisper-recorder-cancel-button"
              className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:bg-gray-400 gap-2"
              onClick={onCancel}
            >
              <TrashIcon className="w-4 h-4" />
              <span>
                <Trans id="dEgA5A" />
              </span>
            </button>
          </ReactJsxRuntime.Fragment>
        ) : L ? null : (
          <button
            data-element-id="whisper-recorder-start-button"
            className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
            onClick={() => {
              I("");
              setHref(null);
              es();
            }}
            autoFocus={true}
            data-autofocus={true}
          >
            <CircleSolidIcon className="w-4 h-4" />
            <span>
              {T || href
                ? CoreI18n._({
                    id: "GyaNUA",
                  })
                : CoreI18n._({
                    id: "w80YWM",
                  })}
            </span>
          </button>
        )}
      </div>
      {!L && !x && (
        <div>
          <Trans
            id="mp5yqd"
            components={{
              0: (
                <button
                  data-element-id="whisper-recorder-upload-button"
                  className="text-blue-500 cursor-pointer hover:underline disabled:no-underline disabled:cursor-default"
                  onClick={() => inputRef.current?.click()}
                  disabled={x || L}
                />
              ),
            }}
          />
          <input
            data-element-id="whisper-recorder-file-input"
            ref={inputRef}
            type="file"
            accept=".flac,.mp3,.mp4,.mpeg,.mpga,.m4a,.ogg,.wav,.webm"
            className="hidden"
            onChange={(e) => {
              B("");
              try {
                let t = e.target.files[0];
                el(t, null, {
                  preventAutoSend: true,
                });
              } catch (error) {
                console.error(error);
                B(i18n._(j));
              }
            }}
          />
        </div>
      )}
    </div>
  );
}
