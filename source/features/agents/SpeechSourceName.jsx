import { Trans } from "@lingui/react";

/** The name of the speech service an agent uses. */
export function SpeechSourceName({ character }) {
  if (character.speechSettings?.speechSource === "openai-text-to-speech")
    return (
      <div>
        <Trans id="lKxYcA" /* OpenAI Text-to-speech */ />
      </div>
    );
  if (character.speechSettings?.speechSource === "elevenlabs")
    return (
      <div>
        <Trans id="8wFbC2" /* ElevenLabs */ />
      </div>
    );
  if (character.speechSettings?.speechSource === "browser")
    return (
      <div>
        <Trans id="ZtCLxJ" /* Browser (Web Speech API) */ />
      </div>
    );
  return (
    <div>
      <Trans id="E_QGRL" /* Disabled */ />
    </div>
  );
}
