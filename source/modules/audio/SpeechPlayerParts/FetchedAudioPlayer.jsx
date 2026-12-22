import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { useMountEffect } from "../../ui/MountEffectHook.jsx";
import { u, speechRequestQueue, messageFWsBTs } from "../SpeechPlayer.jsx";
import { DownloadTrayIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
export function FetchedAudioPlayer({
  onCancelled,
  onRefused,
  fetchAudio,
  allowDownload = true,
}) {
  const { i18n, _: _10 } = useLingui();
  const [flag, setFlag] = useState(false);
  const [state, setState] = useState(null);
  const [flag2, setFlag2] = useState(false);
  const [volume] = u();
  const audioRef = useRef(null);
  const ref = useRef(null);
  const volumeRef = useRef(volume);
  useMountEffect(() => {
    handleAddSpeechRequestQueue();
  });
  useEffect(
    () => () => {
      ref.current = true;
    },
    [],
  );
  useEffect(() => {
    volumeRef.current = volume;
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume, flag]);
  const handleAddSpeechRequestQueue = async () => {
    setFlag(true);
    ref.current = false;
    speechRequestQueue.add(() => {
      if (!ref.current) {
        setFlag(false);
        return callback3();
      }
    }, undefined);
  };
  const callback2 = async (audio) => {
    if (audio.errorMessage) return audio.errorMessage;
    try {
      const responseData = await audio.json();
      return (
        _10({
          id: "9OIlwU" /* Unable to play audio: */,
        }) +
        " " +
        (responseData?.userMessage ||
          responseData?.detail?.message ||
          JSON.stringify(responseData))
      );
    } catch (error) {
      return i18n._(messageFWsBTs);
    }
  };
  const _ = async (audio) => {
    const state2 = await callback2(audio);
    if (!ref.current) {
      if (onRefused) {
        onRefused(state2);
      } else {
        setState(state2);
      }
    }
  };
  const handleClick = async () => {
    if (allowDownload) {
      try {
        setFlag2(true);
        const audio = await fetchAudio();
        if (!audio.ok) {
          setState(await callback2(audio));
          setFlag2(false);
          return;
        }
        const blob = await audio.blob();
        var objectUrl = window.URL.createObjectURL(blob);
        const element = document.createElement("a");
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
  };
  const callback3 = () =>
    new Promise(async (resolve, reject) => {
      try {
        const audio = await fetchAudio();
        if (!audio.ok) {
          await _(audio);
          resolve();
          return;
        }
        const text = "audio/mpeg";
        if (window.MediaSource && MediaSource.isTypeSupported(text)) {
          const reader = audio.body.getReader();
          const mediaSource = new MediaSource();
          audioRef.current.src = URL.createObjectURL(mediaSource);
          audioRef.current.addEventListener("ended", () => {
            resolve();
          });
          audioRef.current.addEventListener("pause", () => {
            resolve();
          });
          mediaSource.addEventListener("sourceopen", () => {
            const element = mediaSource.addSourceBuffer(text);
            !(async function t() {
              try {
                const { done, value } = await reader.read();
                if (done) {
                  mediaSource.endOfStream();
                  return;
                }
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
          audioRef.current.volume = volumeRef.current;
          await audioRef.current.play();
        } else {
          try {
            const blob = await audio.blob();
            const objectUrl = URL.createObjectURL(blob);
            audioRef.current.addEventListener("ended", () => {
              resolve();
            });
            audioRef.current.addEventListener("pause", () => {
              resolve();
            });
            audioRef.current.src = objectUrl;
            audioRef.current.volume = volumeRef.current;
            await audioRef.current.play();
          } catch (error) {
            if (
              error instanceof DOMException &&
              error.name === "NotAllowedError"
            ) {
              setState(
                _10({
                  id: "UrPLkb" /* Automatic audio playback was prevented by the browser. Tap the play button to start playin... */,
                }),
              );
              resolve();
              return;
            }
            setState(i18n._(messageFWsBTs) + " " + error.message);
            resolve();
          }
        }
      } catch (error) {
        console.error(error);
        resolve();
      }
    });
  return flag ? (
    <CenteredRow
      textSize="xs"
      weight="semibold"
      className="text-gray-500"
      gap="2"
      padding="2"
    >
      <LoadingSpinner />
      <div>
        <Trans id="kWu0yk" /* Waiting for previous audio to finish... */ />
      </div>
      <button
        data-element-id="audio-player-cancel-button"
        onClick={onCancelled}
        className="text-red-500 hover:underline"
      >
        <Trans id="dEgA5A" /* Cancel */ />
      </button>
    </CenteredRow>
  ) : (
    <>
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
    </>
  );
}
