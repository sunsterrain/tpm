import {
  useElevenStability,
  useElevenClarity,
  useElevenVoice,
  useElevenModelID,
  useElevenAPIKey,
} from "./speechPreferences.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import {
  resolveElevenModelID,
  DEFAULT_ELEVEN_MODEL_ID,
} from "../../services/storage/ChatStorage.ts";
import { FetchedAudioPlayer } from "./FetchedAudioPlayer.tsx";
import type { MouseEventHandler, ReactNode } from "react";

interface ElevenLabsSpeechPlayerProps {
  content: string;
  onCancelled: MouseEventHandler<HTMLButtonElement>;
  onRefused: (refusalMessage: ReactNode) => void;
  speechSettings: Record<string, any> | undefined;
  isOrgAdmin: boolean | undefined;
}

export function ElevenLabsSpeechPlayer({
  content,
  onCancelled,
  onRefused,
  speechSettings,
  isOrgAdmin,
}: ElevenLabsSpeechPlayerProps) {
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
        const activeVoice = speechSettings?.elevenVoice ?? elevenVoice;
        return fetch(
          isOrgAdmin || chatRuntimeContext.serverHostConfig?.hasElevenLabsAPIKey
            ? `/api/hosted/voice/elevenlabs?voiceID=${activeVoice}&stream=true`
            : `https://api.elevenlabs.io/v1/text-to-speech/${activeVoice}/stream`,
          {
            headers: {
              "Content-Type": "application/json",
              "xi-api-key": elevenAPIKey,
            },
            method: "POST",
            body: JSON.stringify({
              text: content,
              model_id: resolveElevenModelID(speechSettings?.elevenModelID ?? elevenModelID),
              voice_settings: {
                stability: Number(speechSettings?.elevenStability ?? elevenStability),
                similarity_boost: Number(speechSettings?.elevenClarity ?? elevenClarity),
              },
            }),
          },
        );
      }}
      allowDownload={isChatFeatureEnabled("downloadTextToSpeech", chatFeatures)}
    />
  );
}
