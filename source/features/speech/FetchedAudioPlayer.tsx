import { Button } from "../../shared/ui/Button.tsx";
import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { useClampedSpeechVolume, speechRequestQueue } from "./speechPlayerHelpers.ts";
import { DownloadTrayIcon } from "../../shared/icons/libraryIcons.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { LoadingSpinnerRow } from "./LoadingSpinnerRow.tsx";
import type { MouseEventHandler, ReactNode } from "react";

interface FetchedAudioPlayerProps {
  onCancelled?: MouseEventHandler<HTMLButtonElement>;
  onRefused: (refusalMessage: ReactNode) => void;
  fetchAudio: any;
  allowDownload?: boolean;
}

export function FetchedAudioPlayer({
  onCancelled,
  onRefused,
  fetchAudio,
  allowDownload = true,
}: FetchedAudioPlayerProps) {
  const { i18n, _: translate }: any = useLingui();
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [volume] = useClampedSpeechVolume();
  const audioRef = useRef<any>(null);
  const isMountedRef = useRef<boolean | null>(null);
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
  const getErrorMessage = async (audio: any) => {
    if (audio.errorMessage) return audio.errorMessage;
    try {
      const responseData = await audio.json();
      return (
        translate({
          id: "9OIlwU" /* Unable to play audio: */,
        }) +
        " " +
        (responseData?.userMessage || responseData?.detail?.message || JSON.stringify(responseData))
      );
    } catch (error) {
      return i18n._(somethingWentWrongMessage);
    }
  };
  const showPlaybackError = async (audio: Response | { errorMessage: string }) => {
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
        downloadBlob({
          blob: await audio.blob(),
          fileName: `audio-${Date.now()}.mp3`,
        });
      } catch (error) {
        console.error(error);
      }
      setIsDownloading(false);
    }
  };
  const playStream = () =>
    new Promise(async (resolve: any, reject: (reason?: any) => void) => {
      try {
        const audio = await fetchAudio();
        if (!audio.ok) {
          await showPlaybackError(audio);
          resolve();
          return;
        }
        const mimeType = "audio/mpeg";
        if (window.MediaSource && MediaSource.isTypeSupported(mimeType)) {
          const reader = audio.body.getReader();
          const mediaSource = new MediaSource();
          audioRef.current!.src = URL.createObjectURL(mediaSource);
          audioRef.current!.addEventListener("ended", () => {
            resolve();
          });
          audioRef.current!.addEventListener("pause", () => {
            resolve();
          });
          mediaSource.addEventListener("sourceopen", () => {
            const sourceBuffer = mediaSource.addSourceBuffer(mimeType);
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
              } catch (error: any) {
                setErrorMessage(i18n._(somethingWentWrongMessage) + " " + error.message);
                console.error("Error reading from stream:", error);
              }
            })();
          });
          audioRef.current!.volume = volumeRef.current;
          await audioRef.current!.play();
        } else {
          try {
            const blob = await audio.blob();
            const objectUrl = URL.createObjectURL(blob);
            audioRef.current!.addEventListener("ended", () => {
              resolve();
            });
            audioRef.current!.addEventListener("pause", () => {
              resolve();
            });
            audioRef.current!.src = objectUrl;
            audioRef.current!.volume = volumeRef.current;
            await audioRef.current!.play();
          } catch (error: any) {
            if (error instanceof DOMException && error.name === "NotAllowedError") {
              setErrorMessage(
                translate({
                  id: "UrPLkb" /* Automatic audio playback was prevented by the browser. Tap the play button to start playin... */,
                }),
              );
              resolve();
              return;
            }
            setErrorMessage(i18n._(somethingWentWrongMessage) + " " + error.message);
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
      <Button
        data-element-id="audio-player-cancel-button"
        onClick={onCancelled}
        tone="error"
        underlineOnHover
      >
        <Trans id="dEgA5A" /* Cancel */ />
      </Button>
    </LoadingSpinnerRow>
  ) : (
    <>
      <audio data-element-id="audio-player-audio" ref={audioRef} preload="none" controls={true} />
      {allowDownload ? (
        isDownloading ? (
          <LoadingSpinner />
        ) : (
          <button data-element-id="audio-player-download-button" onClick={downloadAudio}>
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
