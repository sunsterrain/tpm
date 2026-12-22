import {
  useOpenAISpeechVoice,
  useOpenAISpeechModel,
  useOpenAISpeechSpeed,
} from "../SpeechPlayer.jsx";
import { useProviders } from "../../providers/ProviderSettingsHook.jsx";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import {
  OPENAI_SPEECH_VOICES,
  isChatFeatureEnabled,
} from "../../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { FetchedAudioPlayer } from "./FetchedAudioPlayer.jsx";
export function OpenAISpeechPlayer({
  content,
  onCancelled,
  onRefused,
  speechSettings,
  useOrgEndpoint,
}) {
  let { _: _ } = useLingui(),
    [openAISpeechVoice, setOpenAISpeechVoice] = useOpenAISpeechVoice(
      OPENAI_SPEECH_VOICES[0],
    ),
    [openAISpeechModel, setOpenAISpeechModel] = useOpenAISpeechModel("tts-1"),
    [openAISpeechSpeed, setOpenAISpeechSpeed] = useOpenAISpeechSpeed(1),
    chatRuntimeContext = useChatRuntimeContext(),
    { chatFeatures } = chatRuntimeContext.serverHostConfig,
    { getProviderSettingsByID } = useProviders(),
    apiKey = getProviderSettingsByID("openai")?.apiKey;
  return (
    <FetchedAudioPlayer
      onCancelled={onCancelled}
      onRefused={onRefused}
      fetchAudio={() => {
        let value = {
          model: speechSettings?.openAISpeechModel ?? openAISpeechModel,
          input: content,
          voice: speechSettings?.openAISpeechVoice ?? openAISpeechVoice,
          speed: Number(speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed),
        };
        return useOrgEndpoint ||
          (chatRuntimeContext.serverHostConfig?.managed &&
            chatRuntimeContext.serverHostConfig?.hasOpenAIAPIKey &&
            isChatFeatureEnabled(
              "useOpenAITextToSpeech",
              chatRuntimeContext.serverHostConfig?.chatFeatures,
            ) &&
            !chatRuntimeContext.serverHostConfig?.requireLicenseKey)
          ? fetch("/api/hosted/voice/openai", {
              method: "POST",
              body: JSON.stringify(value),
            })
          : apiKey
            ? fetch("https://api.openai.com/v1/audio/speech", {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${apiKey}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(value),
              })
            : {
                errorMessage: _({
                  id: "BLqwK7",
                }),
              };
      }}
      allowDownload={isChatFeatureEnabled("downloadTextToSpeech", chatFeatures)}
    />
  );
}
