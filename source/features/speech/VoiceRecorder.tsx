import { VoiceRecorderStatus } from "./VoiceRecorderStatus.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useEffect, useRef, useState } from "react";
import { useVoiceLanguage } from "./speechPreferences.ts";

import { i18n } from "@lingui/core";

interface VoiceRecorderProps {
  startRecordOnMount: boolean;
  onCancel?: (...args: any[]) => void;
  onTextAvailable?: (event: string, options?: any) => void;
}

export function VoiceRecorder({
  startRecordOnMount,
  onCancel,
  onTextAvailable,
}: VoiceRecorderProps) {
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [finalText, setFinalText] = useState("");
  const [isRecognitionUnavailable, setIsRecognitionUnavailable] = useState(false);
  const [voiceLanguage] = useVoiceLanguage("en-US");
  const recognitionRef = useRef<any>(null);
  const isListeningRef = useRef(false);
  const previousTextRef = useRef("");
  useEffect(() => {
    if (recognitionRef.current) {
      recognitionRef.current.abort();
      recognitionRef.current = null;
    }
    if ("webkitSpeechRecognition" in window) {
      recognitionRef.current = new (window as any).webkitSpeechRecognition();
      recognitionRef.current.lang = voiceLanguage;
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.onstart = function () {};
      recognitionRef.current.onresult = function (recognitionEvent: any) {
        const existingText = previousTextRef.current + (previousTextRef.current ? "\n" : "");
        let finalText = existingText;
        let interimText = existingText;
        for (
          let resultIndex = recognitionEvent.resultIndex;
          resultIndex < recognitionEvent.results.length;
          ++resultIndex
        ) {
          if (recognitionEvent.results[resultIndex].isFinal) {
            finalText += recognitionEvent.results[resultIndex][0].transcript;
          } else {
            interimText += recognitionEvent.results[resultIndex][0].transcript;
          }
        }
        setInterimText(interimText);
        setFinalText(finalText);
      };
      recognitionRef.current.onerror = function (errorEvent: any) {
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
      recognitionRef.current.onend = function () {
        if (isListeningRef.current) {
          setFinalText((previousText) => {
            previousTextRef.current = previousText;
            return previousText;
          });
          setInterimText("");
          recognitionRef.current?.start();
        }
      };
    } else setIsRecognitionUnavailable(true);
  }, [voiceLanguage]);
  useMountEffect(() => {
    if (startRecordOnMount) {
      startListening();
    }
    return () => {
      stopListening(true);
    };
  });
  const startListening = async () => {
    previousTextRef.current = "";
    setInterimText("");
    setFinalText("");
    setIsListening(true);
    isListeningRef.current = true;
    if (isListeningRef.current) {
      recognitionRef.current?.stop();
    }
    recognitionRef.current?.start();
  };
  const stopListening = (isCancelled: boolean) => {
    isListeningRef.current = false;
    const transcript =
      interimText && !finalText.includes(interimText.trim())
        ? finalText + " " + interimText.trim()
        : finalText;
    setIsListening(false);
    recognitionRef.current?.stop();
    if (!isCancelled) {
      onTextAvailable!(transcript);
    }
  };
  return (
    <VoiceRecorderStatus
      isListening={isListening}
      isRecognitionUnavailable={isRecognitionUnavailable}
      interimText={interimText}
      finalText={finalText}
      stopListening={stopListening}
      startListening={startListening}
    />
  );
}
