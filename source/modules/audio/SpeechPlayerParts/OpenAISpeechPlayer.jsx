import { useOpenAISpeechVoice, useOpenAISpeechModel, useOpenAISpeechSpeed } from "../SpeechPlayer.jsx";
import { ProviderSettingsHook_f } from "../../providers/ProviderSettingsHook.jsx";
import { ChatRuntimeContext_s } from "../../chat/ChatRuntimeContext.jsx";
import { ow as ChatUtilities_ow, isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { useLingui } from "@lingui/react";
import { FetchedAudioPlayer } from "./FetchedAudioPlayer.jsx";
export function OpenAISpeechPlayer({
  content,
  onCancelled,
  onRefused,
  speechSettings,
  useOrgEndpoint
}) {
  let {
      _: s
    } = useLingui(),
    [openAISpeechVoice, setOpenAISpeechVoice] = useOpenAISpeechVoice(ChatUtilities_ow[0]),
    [openAISpeechModel, setOpenAISpeechModel] = useOpenAISpeechModel("tts-1"),
    [openAISpeechSpeed, setOpenAISpeechSpeed] = useOpenAISpeechSpeed(1),
    h = ChatRuntimeContext_s(),
    {
      chatFeatures
    } = h.serverHostConfig,
    {
      getProviderSettingsByID
    } = ProviderSettingsHook_f(),
    b = getProviderSettingsByID("openai")?.apiKey;
  return <FetchedAudioPlayer onCancelled={onCancelled} onRefused={onRefused} fetchAudio={() => {
    let t = {
      model: speechSettings?.openAISpeechModel ?? openAISpeechModel,
      input: content,
      voice: speechSettings?.openAISpeechVoice ?? openAISpeechVoice,
      speed: Number(speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed)
    };
    return useOrgEndpoint || h.serverHostConfig?.managed && h.serverHostConfig?.hasOpenAIAPIKey && isChatFeatureEnabled("useOpenAITextToSpeech", h.serverHostConfig?.chatFeatures) && !h.serverHostConfig?.requireLicenseKey ? fetch("/api/hosted/voice/openai", {
      method: "POST",
      body: JSON.stringify(t)
    }) : b ? fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${b}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(t)
    }) : {
      errorMessage: s({
        id: "BLqwK7"
      })
    };
  }} allowDownload={isChatFeatureEnabled("downloadTextToSpeech", chatFeatures)} />;
}
