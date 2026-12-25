import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import {
  useClampedSpeechVolume,
  speechRequestQueue,
} from "./speechPlayerHelpers.js";
import { DownloadTrayIcon } from "../../shared/icons/DownloadTrayIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { LoadingSpinnerRow } from "./LoadingSpinnerRow.jsx";

export function FetchedAudioPlayer({
  onCancelled,
  onRefused,
  fetchAudio,
  allowDownload = true,
}) {
  const { i18n, _: translate } = useLingui();
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [volume] = useClampedSpeechVolume();
  const audioRef = useRef(null);
  const isMountedRef = useRef(null);
  const volumeRef = useRef(volume);
  useMountEffect(() => {
    handleAddSpeechRequestQueue();
  });
  useEffect(
    () => () => {
      isMountedRef.current = true;
    },
    [],
  );
  useEffect(() => {
    volumeRef.current = volume;
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume, isPlaying]);
  const handleAddSpeechRequestQueue = async () => {
    setIsPlaying(true);
    isMountedRef.current = false;
    speechRequestQueue.add(() => {
      if (!isMountedRef.current) {
        setIsPlaying(false);
        return playStream();
      }
    }, undefined);
  };
  const getErrorMessage = async (audio) => {
    if (audio.errorMessage) return audio.errorMessage;
    try {
      const responseData = await audio.json();
      return (
        translate({
          id: "9OIlwU" /* Unable to play audio: */,
        }) +
        " " +
        (responseData?.userMessage ||
          responseData?.detail?.message ||
          JSON.stringify(responseData))
      );
    } catch (error) {
      return i18n._(somethingWentWrongMessage);
    }
  };
  const showPlaybackError = async (audio) => {
    const errorText = await getErrorMessage(audio);
    if (!isMountedRef.current) {
      if (onRefused) {
        onRefused(errorText);
      } else {
        setErrorMessage(errorText);
      }
    }
  };
  const downloadAudio = async () => {
    if (allowDownload) {
      try {
        setIsDownloading(true);
        const audio = await fetchAudio();
        if (!audio.ok) {
          setErrorMessage(await getErrorMessage(audio));
          setIsDownloading(false);
          return;
        }
        const blob = await audio.blob();
        const objectUrl = window.URL.createObjectURL(blob);
        const downloadLink = document.createElement("a");
        downloadLink.setAttribute("href", objectUrl);
        downloadLink.setAttribute("download", `audio-${Date.now()}.mp3`);
        document.body.appendChild(downloadLink);
        downloadLink.click();
        downloadLink.remove();
      } catch (error) {
        console.error(error);
      }
      setIsDownloading(false);
    }
  };
  const playStream = () =>
    new Promise(async (resolve, reject) => {
      try {
        const audio = await fetchAudio();
        if (!audio.ok) {
          await showPlaybackError(audio);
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
            const sourceBuffer = mediaSource.addSourceBuffer(text);
            !(async function appendNextChunk() {
              try {
                const { done, value: audioChunk } = await reader.read();
                if (done) {
                  mediaSource.endOfStream();
                  return;
                }
                sourceBuffer.appendBuffer(audioChunk);
                sourceBuffer.addEventListener("updateend", appendNextChunk, {
                  once: true,
                });
              } catch (error) {
                setErrorMessage(
                  i18n._(somethingWentWrongMessage) + " " + error.message,
                );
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
              setErrorMessage(
                translate({
                  id: "UrPLkb" /* Automatic audio playback was prevented by the browser. Tap the play button to start playin... */,
                }),
              );
              resolve();
              return;
            }
            setErrorMessage(
              i18n._(somethingWentWrongMessage) + " " + error.message,
            );
            resolve();
          }
        }
      } catch (error) {
        console.error(error);
        resolve();
      }
    });
  return isPlaying ? (
    <LoadingSpinnerRow>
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
    </LoadingSpinnerRow>
  ) : (
    <>
      <audio
        data-element-id="audio-player-audio"
        ref={audioRef}
        preload="none"
        controls={true}
      />
      {allowDownload ? (
        isDownloading ? (
          <LoadingSpinner />
        ) : (
          <button
            data-element-id="audio-player-download-button"
            onClick={downloadAudio}
          >
            <DownloadTrayIcon className="w-4 h-4" />
          </button>
        )
      ) : null}
      {errorMessage ? (
        <Stack textSize="xs" weight="semibold" tone="error">
          {errorMessage}
        </Stack>
      ) : null}
    </>
  );
}
