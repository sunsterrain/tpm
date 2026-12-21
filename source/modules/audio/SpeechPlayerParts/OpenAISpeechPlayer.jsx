import {
  useOpenAISpeechVoice,
  useOpenAISpeechModel,
  useOpenAISpeechSpeed,
} from "../SpeechPlayer.jsx";
import { ProviderSettingsHook } from "../../providers/ProviderSettingsHook.jsx";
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
  let { _: s } = useLingui(),
    [openAISpeechVoice, setOpenAISpeechVoice] = useOpenAISpeechVoice(
      OPENAI_SPEECH_VOICES[0],
    ),
    [openAISpeechModel, setOpenAISpeechModel] = useOpenAISpeechModel("tts-1"),
    [openAISpeechSpeed, setOpenAISpeechSpeed] = useOpenAISpeechSpeed(1),
    h = useChatRuntimeContext(),
    { chatFeatures } = h.serverHostConfig,
    { getProviderSettingsByID } = ProviderSettingsHook(),
    b = getProviderSettingsByID("openai")?.apiKey;
  return (
    <FetchedAudioPlayer
      onCancelled={onCancelled}
      onRefused={onRefused}
      fetchAudio={() => {
        let t = {
          model: speechSettings?.openAISpeechModel ?? openAISpeechModel,
          input: content,
          voice: speechSettings?.openAISpeechVoice ?? openAISpeechVoice,
          speed: Number(speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed),
        };
        return useOrgEndpoint ||
          (h.serverHostConfig?.managed &&
            h.serverHostConfig?.hasOpenAIAPIKey &&
            isChatFeatureEnabled(
              "useOpenAITextToSpeech",
              h.serverHostConfig?.chatFeatures,
            ) &&
            !h.serverHostConfig?.requireLicenseKey)
          ? fetch("/api/hosted/voice/openai", {
              method: "POST",
              body: JSON.stringify(t),
            })
          : b
            ? fetch("https://api.openai.com/v1/audio/speech", {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${b}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(t),
              })
            : {
                errorMessage: s({
                  id: "BLqwK7",
                }),
              };
      }}
      allowDownload={isChatFeatureEnabled("downloadTextToSpeech", chatFeatures)}
    />
  );
}
