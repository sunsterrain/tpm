import { LinguiReact, useOpenAISpeechVoice, ChatUtilitiesApi, useOpenAISpeechModel, useOpenAISpeechSpeed, ChatRuntimeContextApi, ProviderSettingsHookApi } from "../SpeechPlayer.jsx";
import { OpenAISpeechPlayer } from "./OpenAISpeechPlayer.jsx";
export function OpenAISpeechPlayer2({
  content,
  onCancelled,
  onRefused,
  speechSettings,
  useOrgEndpoint
}) {
  let {
      _: s
    } = (0, LinguiReact.z)(),
    [openAISpeechVoice, setOpenAISpeechVoice] = useOpenAISpeechVoice(ChatUtilitiesApi.ow[0]),
    [openAISpeechModel, setOpenAISpeechModel] = useOpenAISpeechModel("tts-1"),
    [openAISpeechSpeed, setOpenAISpeechSpeed] = useOpenAISpeechSpeed(1),
    h = (0, ChatRuntimeContextApi.s)(),
    {
      chatFeatures
    } = h.serverHostConfig,
    {
      getProviderSettingsByID
    } = (0, ProviderSettingsHookApi.f)(),
    b = getProviderSettingsByID("openai")?.apiKey;
  return <OpenAISpeechPlayer onCancelled={onCancelled} onRefused={onRefused} fetchAudio={() => {
    let t = {
      model: speechSettings?.openAISpeechModel ?? openAISpeechModel,
      input: content,
      voice: speechSettings?.openAISpeechVoice ?? openAISpeechVoice,
      speed: Number(speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed)
    };
    return useOrgEndpoint || h.serverHostConfig?.managed && h.serverHostConfig?.hasOpenAIAPIKey && (0, ChatUtilitiesApi.isChatFeatureEnabled)("useOpenAITextToSpeech", h.serverHostConfig?.chatFeatures) && !h.serverHostConfig?.requireLicenseKey ? fetch("/api/hosted/voice/openai", {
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
  }} allowDownload={(0, ChatUtilitiesApi.isChatFeatureEnabled)("downloadTextToSpeech", chatFeatures)} />;
}
