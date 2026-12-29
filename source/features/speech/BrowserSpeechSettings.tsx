import { ResetSpeechSettingButton } from "./ResetSpeechSettingButton.tsx";
import { SpeechSlider } from "./SpeechSlider.tsx";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";
import { SliderFieldLabel } from "./ui/SliderFieldLabel.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import { useBrowserVoice, useBrowserVoiceRate, useBrowserVoicePitch } from "./speechPreferences.ts";

function SpeechUnsupportedNotice(props: StackProps) {
  return (
    <Box padding="4" textAlign="center" tone="captionGray" className="text-red-500" {...props} />
  );
}

interface BrowserSpeechSettingsProps {
  speechSettings?: Record<string, any>;
  handleChangeSpeechSetting?: (changes: { browserVoice: any } | Record<string, number>) => void;
}

export function BrowserSpeechSettings({
  speechSettings,
  handleChangeSpeechSetting,
}: BrowserSpeechSettingsProps) {
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const [voices, setVoices] = useState<{ voiceURI: string; name: string; lang: string }[]>([]);
  const [browserVoice, setBrowserVoice] = useBrowserVoice();
  const [browserVoiceRate, setBrowserVoiceRate] = useBrowserVoiceRate(1);
  const [browserVoicePitch, setBrowserVoicePitch] = useBrowserVoicePitch(1);
  useEffect(() => {
    if ("speechSynthesis" in window) {
      setIsSpeechSupported(true);
      handleVoiceschanged();
      if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
        window.speechSynthesis.addEventListener("voiceschanged", handleVoiceschanged);
      }
      return () => {
        if (window.speechSynthesis && window.speechSynthesis.removeEventListener) {
          window.speechSynthesis.removeEventListener("voiceschanged", handleVoiceschanged);
        }
      };
    }
  }, []);
  const handleVoiceschanged = () => {
    setVoices(
      speechSynthesis.getVoices().map((voice) => ({
        voiceURI: voice.voiceURI,
        name: voice.name,
        lang: voice.lang,
      })),
    );
  };
  return isSpeechSupported ? (
    <Stack space="4">
      <Stack space="2">
        <CenteredRow gap="2">
          <FieldLabel weight="semibold" fixed>
            <Trans id="cKuv8v" /* Voice: */ />
          </FieldLabel>
          <CompactSelectField
            data-element-id="settings-browser-speech-voice-select"
            id="model"
            variant="ringGrayDim"
            value={speechSettings?.browserVoice ?? browserVoice}
            onChange={(event) =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoice: event.target.value,
                  })
                : setBrowserVoice(event.target.value)
            }
          >
            {voices.map((voice) => (
              <option value={voice.voiceURI} key={voice.voiceURI}>
                {voice.name}
                {" ("}
                {voice.lang})
              </option>
            ))}
          </CompactSelectField>
        </CenteredRow>
        <Stack textSize="xs">
          <Trans id="CvvaRA" /* Note: some voices have different character limits. */ />
        </Stack>
      </Stack>
      <Stack space="2">
        <SliderFieldLabel>
          <div>
            <Trans
              id="TAocpQ"
              /* Rate: {0} */ values={{
                0: speechSettings?.browserVoiceRate ?? browserVoiceRate,
              }}
            />
          </div>
          <ResetSpeechSettingButton
            elementId="settings-browser-speech-rate-reset-button"
            settingName="browserVoiceRate"
            handleChangeSpeechSetting={handleChangeSpeechSetting}
            onSaveValue={setBrowserVoiceRate}
          />
        </SliderFieldLabel>
        <SpeechSlider
          elementId="settings-browser-speech-rate-input"
          settingName="browserVoiceRate"
          max={2}
          step={0.1}
          speechSettings={speechSettings}
          handleChangeSpeechSetting={handleChangeSpeechSetting}
          savedValue={browserVoiceRate}
          onSaveValue={setBrowserVoiceRate}
          startLabel={<Trans id="w625t8" /* Slower */ />}
          endLabel={<Trans id="qmIOJX" /* Faster */ />}
        />
      </Stack>
      <Stack space="2">
        <SliderFieldLabel>
          <Trans
            id="PBh8Vb"
            /* Pitch: {0} */ values={{
              0: speechSettings?.browserVoicePitch ?? browserVoicePitch,
            }}
          />
          <ResetSpeechSettingButton
            elementId="settings-browser-speech-pitch-reset-button"
            settingName="browserVoicePitch"
            handleChangeSpeechSetting={handleChangeSpeechSetting}
            onSaveValue={setBrowserVoicePitch}
          />
        </SliderFieldLabel>
        <SpeechSlider
          elementId="settings-browser-speech-pitch-input"
          settingName="browserVoicePitch"
          max={2}
          step={0.1}
          speechSettings={speechSettings}
          handleChangeSpeechSetting={handleChangeSpeechSetting}
          savedValue={browserVoicePitch}
          onSaveValue={setBrowserVoicePitch}
          startLabel={<Trans id="pdO539" /* Lower */ />}
          endLabel={<Trans id="bgYTxy" /* Higher */ />}
        />
      </Stack>
    </Stack>
  ) : (
    <SpeechUnsupportedNotice>
      <Trans id="Wzyks2" /* Your browser does not support speech synthesis. */ />
    </SpeechUnsupportedNotice>
  );
}
