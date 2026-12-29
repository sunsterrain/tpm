import { Trans } from "@lingui/react";
import type { Agent } from "../../shared/types";

/** The name of the speech service an agent uses. */
export function SpeechSourceName({ character }: { character: Agent }) {
  if (character.speechSettings?.speechSource === "openai-text-to-speech")
    return (
      <div>
        <Trans id="OpenAI Text-to-speech" />
      </div>
    );
  if (character.speechSettings?.speechSource === "elevenlabs")
    return (
      <div>
        <Trans id="ElevenLabs" />
      </div>
    );
  if (character.speechSettings?.speechSource === "browser")
    return (
      <div>
        <Trans id="Browser (Web Speech API)" />
      </div>
    );
  return (
    <div>
      <Trans id="Disabled" />
    </div>
  );
}
