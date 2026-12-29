import { ResetSpeechSettingButton } from "./ResetSpeechSettingButton.tsx";
import { SpeechSlider } from "./SpeechSlider.tsx";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";

import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";
import { SliderFieldLabel } from "./ui/SliderFieldLabel.tsx";

import { useBrowserVoice, useBrowserVoiceRate, useBrowserVoicePitch } from "./speechPreferences.ts";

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
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-center gap-2">
          <label className="font-semibold shrink-0">
            <Trans id="Voice:" />
          </label>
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
        </div>
        <div className="text-xs">
          <Trans id="Note: some voices have different character limits." />
        </div>
      </div>
      <div className="space-y-2">
        <SliderFieldLabel>
          <div>
            <Trans
              id="Rate: {0}"
              values={{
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
          startLabel={<Trans id="Slower" />}
          endLabel={<Trans id="Faster" />}
        />
      </div>
      <div className="space-y-2">
        <SliderFieldLabel>
          <Trans
            id="Pitch: {0}"
            values={{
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
          startLabel={<Trans id="Lower" />}
          endLabel={<Trans id="Higher" />}
        />
      </div>
    </div>
  ) : (
    <div className="p-4 text-center text-gray-500 text-red-500">
      <Trans id="Your browser does not support speech synthesis." />
    </div>
  );
}
