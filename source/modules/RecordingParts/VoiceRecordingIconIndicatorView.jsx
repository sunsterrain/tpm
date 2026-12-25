import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useEffect, useRef, useState } from "react";
import { useVoiceLanguage2, VoiceLanguageSelectView } from "../Recording.jsx";
import {
  MicrophoneIcon,
  StopSquareIcon,
  TrashIcon,
  CircleSolidIcon,
} from "../icons/ReactIconsLargeSolidPack.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
export function VoiceRecordingIconIndicatorView({
  startRecordOnMount,
  onCancel,
  onTextAvailable,
}) {
  const [isListening, setIsListening] = useState(false);
  const [text, setText] = useState("");
  const [index, setIndex] = useState("");
  const [isRecognitionUnavailable, setIsRecognitionUnavailable] =
    useState(false);
  const [voiceLanguage] = useVoiceLanguage2("en-US");
  const ref = useRef(null);
  const isListeningRef = useRef(false);
  const previousTextRef = useRef("");
  useEffect(() => {
    if (ref.current) {
      ref.current.abort();
      ref.current = null;
    }
    if ("webkitSpeechRecognition" in window) {
      ref.current = new window.webkitSpeechRecognition();
      ref.current.lang = voiceLanguage;
      ref.current.continuous = false;
      ref.current.interimResults = true;
      ref.current.onstart = function () {};
      ref.current.onresult = function (recognitionEvent) {
        for (
          var index =
              previousTextRef.current + (previousTextRef.current ? "\n" : ""),
            interimText =
              previousTextRef.current + (previousTextRef.current ? "\n" : ""),
            resultIndex = recognitionEvent.resultIndex;
          resultIndex < recognitionEvent.results.length;
          ++resultIndex
        ) {
          if (recognitionEvent.results[resultIndex].isFinal) {
            index += recognitionEvent.results[resultIndex][0].transcript;
          } else {
            interimText += recognitionEvent.results[resultIndex][0].transcript;
          }
        }
        setText(interimText);
        setIndex(index);
      };
      ref.current.onerror = function (errorEvent) {
        if (errorEvent.error !== "no-speech") {
          setIsListening(false);
          isListeningRef.current = false;
          if (
            errorEvent.error === "not-allowed" ||
            errorEvent.error === "service-not-allowed" ||
            errorEvent.error === "language-not-supported"
          ) {
            setIsRecognitionUnavailable(true);
            window.alert(
              i18n._({
                id: "ZqFmVi" /* Sorry. Voice input is not yet supported on your device/browser. */,
              }),
            );
          }
          console.error("failed", errorEvent);
        }
      };
      ref.current.onend = function () {
        if (isListeningRef.current) {
          setIndex((previousText) => {
            previousTextRef.current = previousText;
            return previousText;
          });
          setText("");
          ref.current?.start();
        }
      };
    } else setIsRecognitionUnavailable(true);
  }, [voiceLanguage]);
  useMountEffect(() => {
    if (startRecordOnMount) {
      handleClick();
    }
    return () => {
      updateFlag(true);
    };
  });
  const handleClick = async () => {
    previousTextRef.current = "";
    setText("");
    setIndex("");
    setIsListening(true);
    isListeningRef.current = true;
    if (isListeningRef.current) {
      ref.current?.stop();
    }
    ref.current?.start();
  };
  const updateFlag = (isCancelled) => {
    isListeningRef.current = false;
    const amount =
      text && !index.includes(text.trim()) ? index + " " + text.trim() : index;
    setIsListening(false);
    ref.current?.stop();
    if (!isCancelled) {
      onTextAvailable(amount);
    }
  };
  return (
    <div>
      <Stack textAlign="center" my="2">
        <div
          data-element-id="voice-recording-icon-indicator"
          className="rounded-full bg-gray-300 dark:bg-zinc-600 dark:hover:bg-zinc-500 p-6 inline-flex items-center justify-center transition-all hover:bg-gray-200 space-x-2"
        >
          <MicrophoneIcon
            className={"w-8 h-8 " + (isListening ? "animate-listening" : "")}
          />
        </div>
        {isListening ? (
          <div
            data-element-id="voice-recording-text-indicator"
            className="animate-listening whitespace-nowrap text-base my-2"
          >
            <Trans id="95r17U" /* Listening... */ />
          </div>
        ) : null}
      </Stack>
      {isRecognitionUnavailable ? (
        <Stack
          my="2"
          className="text-red-500"
          weight="semibold"
          textAlign="center"
        >
          <Trans
            id="04ofk2" /* Sorry, your browser/device does not support Speech-to-Text API. Please select another Spee... */
          />
        </Stack>
      ) : (
        <div>
          <Stack my="4" px="2" className="max-w-[250px]" mx="auto">
            <VoiceLanguageSelectView />
          </Stack>
          {isListening ? (
            <div className="p-2 rounded-md border border-gray-200 dark:border-gray-700 dark:bg-gray-800 bg-gray-100 text-sm my-4 whitespace-pre-line">
              {text || index ? (
                <div>{text || index}</div>
              ) : (
                <div className="italic text-gray-500">
                  <Trans id="hYlkID" /* Start talking... */ />
                </div>
              )}
            </div>
          ) : null}
          <CenteredRow gap="2">
            {isListening ? (
              <>
                <ActionButton
                  data-element-id="finish-voice-record-button"
                  variant="danger"
                  gap="2"
                  scale="base"
                  onClick={() => {
                    updateFlag(false);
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
                  data-element-id="cancel-voice-record-button"
                  rounded="md"
                  weight="medium"
                  layout="inlineRow"
                  gap="2"
                  focusRing
                  scale="base"
                  padding="md"
                  border
                  className="border-transparent shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:ring-gray-500 disabled:bg-gray-400"
                  onClick={() => updateFlag(true)}
                >
                  <TrashIcon className="w-4 h-4" />
                  <span>
                    <Trans id="dEgA5A" /* Cancel */ />
                  </span>
                </Button>
              </>
            ) : (
              <Stack textAlign="center" my="2">
                <ActionButton
                  data-element-id="voice-recorder-start-button"
                  onClick={handleClick}
                  gap="2"
                  scale="base"
                  autoFocus={true}
                  data-autofocus={true}
                >
                  <CircleSolidIcon className="w-4 h-4" />
                  <span>
                    <Trans id="w80YWM" /* Record */ />
                  </span>
                </ActionButton>
              </Stack>
            )}
          </CenteredRow>
        </div>
      )}
    </div>
  );
}
