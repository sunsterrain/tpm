import { Trans } from "@lingui/react";
import { SpeechApiKeyField } from "./SpeechApiKeyField.tsx";

interface ElevenLabsApiKeyFieldProps {
  elevenAPIKey: string | number | string[];
  isDisabled: boolean;
  setElevenAPIKey: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  testVoice: () => void;
  errorMessage: string | null;
  isTestSuccessful: boolean | null;
}

export function ElevenLabsApiKeyField({
  elevenAPIKey,
  isDisabled,
  setElevenAPIKey,
  testVoice,
  errorMessage,
  isTestSuccessful,
}: ElevenLabsApiKeyFieldProps) {
  return (
    <SpeechApiKeyField
      space="1"
      title={<Trans id="gJaAE1" /* ElevenLabs API Key */ />}
      elementIdPrefix="settings-elevenlabs"
      registerUrl="https://beta.elevenlabs.io/"
      apiKey={elevenAPIKey}
      onChangeApiKey={setElevenAPIKey}
      onCheckKey={testVoice}
      isDisabled={isDisabled}
      errorMessage={errorMessage}
      isTestSuccessful={isTestSuccessful}
      billingNote={
        <Trans
          id="UIpYys" /* Note: You pay for your own API usage directly to ElevenLabs. API requests to ElevenLabs ar... */
        />
      }
    />
  );
}
