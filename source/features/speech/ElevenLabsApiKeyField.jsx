import { Trans } from "@lingui/react";
import { SpeechApiKeyField } from "./SpeechApiKeyField.jsx";

export function ElevenLabsApiKeyField({
  elevenAPIKey,
  isDisabled,
  setElevenAPIKey,
  testVoice,
  errorMessage,
  isTestSuccessful,
}) {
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
