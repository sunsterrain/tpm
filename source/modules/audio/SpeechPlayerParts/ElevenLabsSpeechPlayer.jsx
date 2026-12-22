import {
  useElevenStability,
  useElevenClarity,
  useElevenVoice,
  useElevenModelID,
  useElevenAPIKey,
} from "../SpeechPlayer.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import {
  resolveElevenModelID,
  DEFAULT_ELEVEN_MODEL_ID,
} from "../../ChatStorage.jsx";
import { FetchedAudioPlayer } from "./FetchedAudioPlayer.jsx";
export function ElevenLabsSpeechPlayer({
  content,
  onCancelled,
  onRefused,
  speechSettings,
  useOrgEndpoint,
}) {
  let [elevenStability, setElevenStability] = useElevenStability(0.75),
    [elevenClarity, setElevenClarity] = useElevenClarity(0.75),
    [elevenVoice, setElevenVoice] = useElevenVoice("EXAVITQu4vr4xnSDxMaL"),
    [elevenModelID] = useElevenModelID(DEFAULT_ELEVEN_MODEL_ID),
    [elevenAPIKey, setElevenAPIKey] = useElevenAPIKey(""),
    chatRuntimeContext = useChatRuntimeContext(),
    { chatFeatures } = chatRuntimeContext.serverHostConfig;
  return (
    <FetchedAudioPlayer
      onCancelled={onCancelled}
      onRefused={onRefused}
      fetchAudio={() => {
        let elevenVoice2 = speechSettings?.elevenVoice ?? elevenVoice;
        return fetch(
          useOrgEndpoint ||
            chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey
            ? `/api/hosted/voice/elevenlabs?voiceID=${elevenVoice2}&stream=true`
            : `https://api.elevenlabs.io/v1/text-to-speech/${elevenVoice2}/stream`,
          {
            headers: {
              "Content-Type": "application/json",
              "xi-api-key": elevenAPIKey,
            },
            method: "POST",
            body: JSON.stringify({
              text: content,
              model_id: resolveElevenModelID(
                speechSettings?.elevenModelID ?? elevenModelID,
              ),
              voice_settings: {
                stability: Number(
                  speechSettings?.elevenStability ?? elevenStability,
                ),
                similarity_boost: Number(
                  speechSettings?.elevenClarity ?? elevenClarity,
                ),
              },
            }),
          },
        );
      }}
      allowDownload={isChatFeatureEnabled("downloadTextToSpeech", chatFeatures)}
    />
  );
}
