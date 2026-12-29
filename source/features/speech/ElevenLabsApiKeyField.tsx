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
      className="space-y-1"
      title={<Trans id="ElevenLabs API Key" />}
      elementIdPrefix="settings-elevenlabs"
      registerUrl="https://beta.elevenlabs.io/"
      apiKey={elevenAPIKey}
      onChangeApiKey={setElevenAPIKey}
      onCheckKey={testVoice}
      isDisabled={isDisabled}
      errorMessage={errorMessage}
      isTestSuccessful={isTestSuccessful}
      billingNote={
        <Trans id="Note: You pay for your own API usage directly to ElevenLabs. API requests to ElevenLabs are sent directly from your browser without any intermediate server. No one can see your chat content and audio. Enjoy your privacy!" />
      }
    />
  );
}
