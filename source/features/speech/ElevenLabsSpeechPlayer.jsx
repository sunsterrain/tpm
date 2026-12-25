import {
  useElevenStability,
  useElevenClarity,
  useElevenVoice,
  useElevenModelID,
  useElevenAPIKey,
} from "./speechPreferences.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import {
  resolveElevenModelID,
  DEFAULT_ELEVEN_MODEL_ID,
} from "../../services/storage/ChatStorage.jsx";
import { FetchedAudioPlayer } from "./FetchedAudioPlayer.jsx";

export function ElevenLabsSpeechPlayer({
  content,
  onCancelled,
  onRefused,
  speechSettings,
  useOrgEndpoint,
}) {
  const [elevenStability, setElevenStability] = useElevenStability(0.75);
  const [elevenClarity, setElevenClarity] = useElevenClarity(0.75);
  const [elevenVoice, setElevenVoice] = useElevenVoice("EXAVITQu4vr4xnSDxMaL");
  const [elevenModelID] = useElevenModelID(DEFAULT_ELEVEN_MODEL_ID);
  const [elevenAPIKey, setElevenAPIKey] = useElevenAPIKey("");
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  return (
    <FetchedAudioPlayer
      onCancelled={onCancelled}
      onRefused={onRefused}
      fetchAudio={() => {
        const elevenVoice2 = speechSettings?.elevenVoice ?? elevenVoice;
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
