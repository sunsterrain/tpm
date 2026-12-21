import { useElevenStability, useElevenClarity, useElevenVoice, useElevenModelID, ChatStorageSection4, useElevenAPIKey, ChatRuntimeContextApi, ChatUtilitiesApi } from "../SpeechPlayer.jsx";
import { FetchedAudioPlayer } from "./FetchedAudioPlayer.jsx";
export function ElevenLabsSpeechPlayer({
  content,
  onCancelled,
  onRefused,
  speechSettings,
  useOrgEndpoint
}) {
  let [elevenStability, setElevenStability] = useElevenStability(0.75),
    [elevenClarity, setElevenClarity] = useElevenClarity(0.75),
    [elevenVoice, setElevenVoice] = useElevenVoice("EXAVITQu4vr4xnSDxMaL"),
    [elevenModelID] = useElevenModelID(ChatStorageSection4.z),
    [elevenAPIKey, setElevenAPIKey] = useElevenAPIKey(""),
    x = (0, ChatRuntimeContextApi.s)(),
    {
      chatFeatures
    } = x.serverHostConfig;
  return <FetchedAudioPlayer onCancelled={onCancelled} onRefused={onRefused} fetchAudio={() => {
    let t = speechSettings?.elevenVoice ?? elevenVoice;
    return fetch(useOrgEndpoint || x.serverHostConfig?.hasElevenLabsAPIKey ? `/api/hosted/voice/elevenlabs?voiceID=${t}&stream=true` : `https://api.elevenlabs.io/v1/text-to-speech/${t}/stream`, {
      headers: {
        "Content-Type": "application/json",
        "xi-api-key": elevenAPIKey
      },
      method: "POST",
      body: JSON.stringify({
        text: content,
        model_id: (0, ChatStorageSection4.Y)(speechSettings?.elevenModelID ?? elevenModelID),
        voice_settings: {
          stability: Number(speechSettings?.elevenStability ?? elevenStability),
          similarity_boost: Number(speechSettings?.elevenClarity ?? elevenClarity)
        }
      })
    });
  }} allowDownload={(0, ChatUtilitiesApi.isChatFeatureEnabled)("downloadTextToSpeech", chatFeatures)} />;
}
