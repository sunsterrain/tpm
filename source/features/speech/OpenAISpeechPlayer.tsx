import {
  useOpenAISpeechVoice,
  useOpenAISpeechModel,
  useOpenAISpeechSpeed,
} from "./speechPreferences.ts";
import { useProviders } from "../providers/useProviders.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { OPENAI_SPEECH_VOICES } from "../settings/settingsDefaults.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { useLingui } from "@lingui/react";
import { FetchedAudioPlayer } from "./FetchedAudioPlayer.tsx";
import type { MouseEventHandler, ReactNode } from "react";

interface OpenAISpeechPlayerProps {
  content: string;
  onCancelled?: MouseEventHandler<HTMLButtonElement>;
  onRefused: (refusalMessage: ReactNode) => void;
  speechSettings: Record<string, any> | undefined;
  isOrgAdmin: boolean | undefined;
  onStopped?: () => void;
}

export function OpenAISpeechPlayer({
  content,
  onCancelled,
  onRefused,
  speechSettings,
  isOrgAdmin,
}: OpenAISpeechPlayerProps) {
  const { _: translate } = useLingui();
  const [openAISpeechVoice, setOpenAISpeechVoice] = useOpenAISpeechVoice(OPENAI_SPEECH_VOICES[0]);
  const [openAISpeechModel, setOpenAISpeechModel] = useOpenAISpeechModel("tts-1");
  const [openAISpeechSpeed, setOpenAISpeechSpeed] = useOpenAISpeechSpeed(1);
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  const { getProviderSettingsByID } = useProviders();
  const apiKey = getProviderSettingsByID("openai")?.apiKey;
  return (
    <FetchedAudioPlayer
      onCancelled={onCancelled}
      onRefused={onRefused}
      fetchAudio={() => {
        const speechRequest = {
          model: speechSettings?.openAISpeechModel ?? openAISpeechModel,
          input: content,
          voice: speechSettings?.openAISpeechVoice ?? openAISpeechVoice,
          speed: Number(speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed),
        };
        if (
          isOrgAdmin ||
          (chatRuntimeContext.serverHostConfig?.managed &&
            chatRuntimeContext.serverHostConfig?.hasOpenAIAPIKey &&
            isChatFeatureEnabled(
              "useOpenAITextToSpeech",
              chatRuntimeContext.serverHostConfig?.chatFeatures,
            ) &&
            !chatRuntimeContext.serverHostConfig?.requireLicenseKey)
        ) {
          return fetch("/api/hosted/voice/openai", {
            method: "POST",
            body: JSON.stringify(speechRequest),
          });
        }
        if (apiKey) {
          return fetch("https://api.openai.com/v1/audio/speech", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(speechRequest),
          });
        }
        return {
          errorMessage: translate(
            "OpenAI Text-to-speech requires an OpenAI API Key. Please enter an OpenAI API Key to the app and try again.",
          ),
        };
      }}
      allowDownload={isChatFeatureEnabled("downloadTextToSpeech", chatFeatures)}
    />
  );
}
