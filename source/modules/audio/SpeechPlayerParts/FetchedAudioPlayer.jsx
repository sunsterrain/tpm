import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { u, speechRequestQueue, messageFWsBTs } from "../SpeechPlayer.jsx";
import { DownloadTrayIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../../components/ui/Stack.jsx";
export function FetchedAudioPlayer({
  onCancelled,
  onRefused,
  fetchAudio,
  allowDownload = true,
}) {
  let { i18n, _: _10 } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    [flag2, setFlag2] = React.useState(false),
    [value2] = u(),
    audioRef = React.useRef(null),
    ref = React.useRef(null),
    ref2 = React.useRef(value2);
  MountEffectHook(() => {
    callback();
  });
  React.useEffect(
    () => () => {
      ref.current = true;
    },
    [],
  );
  React.useEffect(() => {
    ref2.current = value2;
    audioRef.current && (audioRef.current.volume = value2);
  }, [value2, flag]);
  let callback = async () => {
      setFlag(true);
      ref.current = false;
      speechRequestQueue.add(
        () => {
          if (!ref.current) {
            setFlag(false);
            return callback3();
          }
        },
        void 0,
      );
    },
    callback2 = async (value) => {
      if (value.errorMessage) return value.errorMessage;
      try {
        let data = await value.json();
        return (
          _10({
            id: "9OIlwU",
          }) +
          " " +
          (data?.userMessage || data?.detail?.message || JSON.stringify(data))
        );
      } catch (error) {
        return i18n._(messageFWsBTs);
      }
    },
    _ = async (value) => {
      let state2 = await callback2(value);
      ref.current || (onRefused ? onRefused(state2) : setState(state2));
    },
    handleClick = async () => {
      if (allowDownload) {
        try {
          setFlag2(true);
          let audio = await fetchAudio();
          if (!audio.ok) {
            setState(await callback2(audio));
            setFlag2(false);
            return;
          }
          let blob = await audio.blob();
          var objectUrl = window.URL.createObjectURL(blob);
          let element = document.createElement("a");
          element.setAttribute("href", objectUrl);
          element.setAttribute("download", `audio-${Date.now()}.mp3`);
          document.body.appendChild(element);
          element.click();
          element.remove();
        } catch (error) {
          console.error(error);
        }
        setFlag2(false);
      }
    },
    callback3 = () =>
      new Promise(async (resolve, reject) => {
        try {
          let audio = await fetchAudio();
          if (!audio.ok) {
            await _(audio);
            resolve();
            return;
          }
          let text = "audio/mpeg";
          if (window.MediaSource && MediaSource.isTypeSupported(text)) {
            let reader = audio.body.getReader(),
              mediaSource = new MediaSource();
            audioRef.current.src = URL.createObjectURL(mediaSource);
            audioRef.current.addEventListener("ended", () => {
              resolve();
            });
            audioRef.current.addEventListener("pause", () => {
              resolve();
            });
            mediaSource.addEventListener("sourceopen", () => {
              let element = mediaSource.addSourceBuffer(text);
              !(async function t() {
                try {
                  let { done, value } = await reader.read();
                  if (done) return void mediaSource.endOfStream();
                  element.appendBuffer(value);
                  element.addEventListener("updateend", t, {
                    once: true,
                  });
                } catch (error) {
                  setState(i18n._(messageFWsBTs) + " " + error.message);
                  console.error("Error reading from stream:", error);
                }
              })();
            });
            audioRef.current.volume = ref2.current;
            await audioRef.current.play();
          } else
            try {
              let blob = await audio.blob(),
                objectUrl = URL.createObjectURL(blob);
              audioRef.current.addEventListener("ended", () => {
                resolve();
              });
              audioRef.current.addEventListener("pause", () => {
                resolve();
              });
              audioRef.current.src = objectUrl;
              audioRef.current.volume = ref2.current;
              await audioRef.current.play();
            } catch (error) {
              if (
                error instanceof DOMException &&
                "NotAllowedError" === error.name
              ) {
                setState(
                  _10({
                    id: "UrPLkb",
                  }),
                );
                resolve();
                return;
              }
              setState(i18n._(messageFWsBTs) + " " + error.message);
              resolve();
            }
        } catch (error) {
          console.error(error);
          resolve();
        }
      });
  return flag ? (
    <Stack
      layout="row"
      align="center"
      justify="center"
      gap="2"
      padding="2"
      textSize="xs"
      weight="semibold"
      className="text-gray-500"
    >
      <LoadingSpinner />
      <div>
        <Trans id="kWu0yk" />
      </div>
      <button
        data-element-id="audio-player-cancel-button"
        onClick={onCancelled}
        className="text-red-500 hover:underline"
      >
        <Trans id="dEgA5A" />
      </button>
    </Stack>
  ) : (
    <ReactJsxRuntime.Fragment>
      <audio
        data-element-id="audio-player-audio"
        ref={audioRef}
        preload="none"
        controls={true}
      />
      {allowDownload ? (
        flag2 ? (
          <LoadingSpinner />
        ) : (
          <button
            data-element-id="audio-player-download-button"
            onClick={handleClick}
          >
            <DownloadTrayIcon className="w-4 h-4" />
          </button>
        )
      ) : null}
      {state ? (
        <Stack textSize="xs" weight="semibold" className="text-red-500">
          {state}
        </Stack>
      ) : null}
    </ReactJsxRuntime.Fragment>
  );
}
