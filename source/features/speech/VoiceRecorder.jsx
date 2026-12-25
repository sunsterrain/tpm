import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { useEffect, useRef, useState } from "react";
import { useVoiceLanguage } from "./speechPreferences.js";
import { VoiceLanguageSelectView } from "./RecordingControls.jsx";
import {
  MicrophoneIcon,
  StopSquareIcon,
  TrashIcon,
  CircleSolidIcon,
} from "../../shared/icons/ReactIconsLargeSolidPack.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { RecordingActionButton } from "../../shared/ui/buttons/RecordingActionButton.jsx";
import { RecordingControlPill } from "../../shared/ui/layout/RecordingControlPill.jsx";
import {
  SorryYourBrowserDeviceDoesNoSection,
  StartTalkingCard,
  VoiceLanguageArea,
  VoiceRecordingTextIndicatorCard,
} from "./VoiceRecordingIconIndicatorViewElements.jsx";

export function VoiceRecorder({
  startRecordOnMount,
  onCancel,
  onTextAvailable,
}) {
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [index, setIndex] = useState("");
  const [isRecognitionUnavailable, setIsRecognitionUnavailable] =
    useState(false);
  const [voiceLanguage] = useVoiceLanguage("en-US");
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
        setInterimText(interimText);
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
          setInterimText("");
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
    setInterimText("");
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
      interimText && !index.includes(interimText.trim())
        ? index + " " + interimText.trim()
        : index;
    setIsListening(false);
    ref.current?.stop();
    if (!isCancelled) {
      onTextAvailable(amount);
    }
  };
  return (
    <div>
      <Stack textAlign="center" my="2">
        <RecordingControlPill data-element-id="voice-recording-icon-indicator">
          <MicrophoneIcon
            className={"w-8 h-8 " + (isListening ? "animate-listening" : "")}
          />
        </RecordingControlPill>
        {isListening ? (
          <VoiceRecordingTextIndicatorCard data-element-id="voice-recording-text-indicator">
            <Trans id="95r17U" /* Listening... */ />
          </VoiceRecordingTextIndicatorCard>
        ) : null}
      </Stack>
      {isRecognitionUnavailable ? (
        <SorryYourBrowserDeviceDoesNoSection>
          <Trans
            id="04ofk2" /* Sorry, your browser/device does not support Speech-to-Text API. Please select another Spee... */
          />
        </SorryYourBrowserDeviceDoesNoSection>
      ) : (
        <div>
          <VoiceLanguageArea>
            <VoiceLanguageSelectView />
          </VoiceLanguageArea>
          {isListening ? (
            <StartTalkingCard>
              {interimText || index ? (
                <div>{interimText || index}</div>
              ) : (
                <div className="italic text-gray-500">
                  <Trans id="hYlkID" /* Start talking... */ />
                </div>
              )}
            </StartTalkingCard>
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
                <RecordingActionButton
                  data-element-id="cancel-voice-record-button"
                  onClick={() => updateFlag(true)}
                >
                  <TrashIcon className="w-4 h-4" />
                  <span>
                    <Trans id="dEgA5A" /* Cancel */ />
                  </span>
                </RecordingActionButton>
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
