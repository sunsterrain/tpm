import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import type { Message } from "../../shared/types";
import { speechRecognitionProviders } from "../settings/settingsDefaults.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { uploadChatFile } from "../attachments/attachmentUploads.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { i18n as CoreI18n } from "@lingui/core";
import type { HostConfig } from "../../shared/types";

const { AZURE_WHISPER, GROQ_WHISPER, OPENAI_WHISPER } = speechRecognitionProviders;

/** Whether the server holds the key for this service, so the recording goes through the server. */
function isTranscribedByServer(transcribeService: string, serverHostConfig: HostConfig) {
  switch (transcribeService) {
    case OPENAI_WHISPER:
      return (
        isChatFeatureEnabled("useOpenAIWhisper", serverHostConfig?.chatFeatures) &&
        !serverHostConfig?.requireLicenseKey
      );
    case GROQ_WHISPER:
      return serverHostConfig?.hasGroqAPIKey;
    case AZURE_WHISPER:
      return serverHostConfig?.hasAzureWhisperAPIKey;
    default:
      return false;
  }
}

const toAudioFile = (blob: Blob, encoding: boolean) =>
  blob instanceof File
    ? blob
    : new File([blob], `input.${encoding || "mp3"}`, {
        type: blob?.type || "audio/mpeg",
      });

/** Send a recording to the chosen transcription service. */
export function createRecordingTranscriber({
  setIsTranscribing,
  transcribeService,
  groqWhisperModel,
  whisperPrompt,
  groqWhisperPrompt,
  azureWhisperPrompt,
  chatRuntimeContext,
  setErrorMessage,
  i18n,
  setRecordingURL,
  azureWhisperEndpoint,
  azureWhisperAPIKey,
  whisperEndpoint,
  groqAPIKey,
  openAIAPIKey,
  onTextAvailable,
  setTranscript,
}: {
  setIsTranscribing: Dispatch<SetStateAction<boolean>>;
  transcribeService: string;
  groqWhisperModel: string;
  whisperPrompt: string;
  groqWhisperPrompt: string;
  azureWhisperPrompt: string;
  chatRuntimeContext: ChatRuntime;
  setErrorMessage: (value: string | Message) => void;
  i18n: I18n;
  setRecordingURL: (value: string) => void;
  azureWhisperEndpoint: string;
  azureWhisperAPIKey: string;
  whisperEndpoint: string | URL | Request;
  groqAPIKey: string;
  openAIAPIKey: () => void;
  onTextAvailable: (...args: any[]) => any;
  setTranscript: Dispatch<SetStateAction<string>>;
}) {
  const isGroq = transcribeService === GROQ_WHISPER;
  const isAzure = transcribeService === AZURE_WHISPER;
  const model = isGroq ? groqWhisperModel : "whisper-1";

  function getPrompt() {
    if (transcribeService === OPENAI_WHISPER) return whisperPrompt;
    return isGroq ? groqWhisperPrompt : azureWhisperPrompt;
  }

  /** Show what went wrong and keep the recording, so it can be downloaded or sent again. */
  function failTranscription(blob: Blob, message?: Message) {
    setErrorMessage(message || i18n._(somethingWentWrongMessage as any));
    setIsTranscribing(false);
    setRecordingURL(URL.createObjectURL(blob));
  }

  const requestFromServer = (blobKey: string) =>
    fetch("/api/hosted-users/audio", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        transcribeService,
        blobKey,
        model,
        prompt: getPrompt(),
      }),
    });

  function requestFromAzure(formData: FormData) {
    if (!azureWhisperEndpoint || !azureWhisperAPIKey)
      throw Error(CoreI18n._({ id: "9jE74n" /* Missing API endpoint or API key. */ }));
    if (!azureWhisperEndpoint.startsWith("https://"))
      throw Error(CoreI18n._({ id: "cTxEen" /* Invalid API endpoint. */ }));
    return fetch(azureWhisperEndpoint, {
      method: "POST",
      headers: {
        "api-key": azureWhisperAPIKey,
      },
      body: formData,
    });
  }

  function requestFromProvider(blob: any) {
    const prompt = getPrompt();
    const formData = new FormData();
    formData.append("file", blob, blob.name || "input.mp3");
    if (!isAzure) {
      formData.append("model", model);
    }
    if (prompt) {
      formData.append("prompt", prompt);
    }
    if (isAzure) return requestFromAzure(formData);
    return fetch(isGroq ? "https://api.groq.com/openai/v1/audio/transcriptions" : whisperEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${isGroq ? groqAPIKey : openAIAPIKey}`,
      },
      body: formData,
    });
  }

  return async function transcribeRecording(
    blob: Blob,
    encoding: boolean,
    transcriptOptions?: any,
  ) {
    setIsTranscribing(true);
    try {
      let response;
      if (isTranscribedByServer(transcribeService, chatRuntimeContext.serverHostConfig)) {
        const { errorMessage, blobKey } = await uploadChatFile({
          file: toAudioFile(blob, encoding),
          temporary: true,
        });
        if (!blobKey || errorMessage) {
          failTranscription(blob, errorMessage);
          return;
        }
        response = await requestFromServer(blobKey);
      } else {
        response = await requestFromProvider(blob);
      }
      if (response.status >= 400) {
        const responseData = await response.json();
        failTranscription(blob, responseData.userMessage || responseData.error?.message);
        return;
      }
      if (!response.ok) {
        failTranscription(blob);
        return;
      }
      const responseData = await response.json();
      if (onTextAvailable) onTextAvailable(responseData.text, transcriptOptions);
      else {
        setTranscript(responseData.text);
        setIsTranscribing(false);
      }
    } catch (error) {
      console.error(error);
      failTranscription(blob);
    }
  };
}
