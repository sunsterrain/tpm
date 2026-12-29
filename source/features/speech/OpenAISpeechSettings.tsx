import { ResetSpeechSettingButton } from "./ResetSpeechSettingButton.tsx";
import { Trans } from "@lingui/react";
import capitalize from "lodash/capitalize";
import { OPENAI_SPEECH_VOICES } from "../settings/settingsDefaults.ts";

import { RangeSlider } from "../../shared/ui/RangeSlider.tsx";
import { LinkIconButton } from "./ui/LinkIconButton.tsx";
import { RangeEndLabels } from "./ui/RangeEndLabels.tsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";
import { SliderFieldLabel } from "./ui/SliderFieldLabel.tsx";
import {
  useOpenAISpeechVoice,
  useOpenAISpeechModel,
  useOpenAISpeechSpeed,
} from "./speechPreferences.ts";
import type { Dispatch, SetStateAction } from "react";

interface OpenAISpeechSettingsProps {
  showAdvanced: boolean;
  setShowAdvanced: Dispatch<SetStateAction<boolean>>;
  speechSettings?: Record<string, any>;
  handleChangeSpeechSetting?: (changes: any) => void;
}

export function OpenAISpeechSettings({
  showAdvanced,
  setShowAdvanced,
  speechSettings,
  handleChangeSpeechSetting,
}: OpenAISpeechSettingsProps) {
  const [openAISpeechVoice, setOpenAISpeechVoice] = useOpenAISpeechVoice();
  const [openAISpeechModel, setOpenAISpeechModel] = useOpenAISpeechModel();
  const [openAISpeechSpeed, setOpenAISpeechSpeed] = useOpenAISpeechSpeed(1);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-2">
        <label className="font-semibold shrink-0">
          <Trans id="Voice:" />
        </label>
        <CompactSelectField
          data-element-id="settings-openai-speech-voice-select"
          id="model"
          variant="ringGrayPlain"
          value={speechSettings?.openAISpeechVoice ?? openAISpeechVoice}
          onChange={(event) =>
            handleChangeSpeechSetting
              ? handleChangeSpeechSetting({
                  openAISpeechVoice: event.target.value,
                })
              : setOpenAISpeechVoice(event.target.value)
          }
        >
          {OPENAI_SPEECH_VOICES.map((item) => (
            <option value={item} className="capitalize" key={item}>
              {capitalize(item)}
            </option>
          ))}
        </CompactSelectField>
        {showAdvanced ? (
          <LinkIconButton
            data-element-id="settings-openai-speech-hide-advanced-button"
            onClick={() => setShowAdvanced(false)}
          >
            <Trans id="Hide Advanced" />
          </LinkIconButton>
        ) : (
          <LinkIconButton
            data-element-id="settings-openai-speech-show-advanced-button"
            onClick={() => setShowAdvanced(true)}
          >
            <Trans id="Advanced Options" />
          </LinkIconButton>
        )}
      </div>
      {showAdvanced ? (
        <>
          <div className="space-y-2">
            <label className="font-semibold shrink-0">
              <Trans id="Model:" />
            </label>
            <CompactSelectField
              data-element-id="settings-openai-speech-model-select"
              id="model"
              variant="ringGrayPlain"
              value={speechSettings?.openAISpeechModel ?? openAISpeechModel}
              onChange={(event) =>
                handleChangeSpeechSetting
                  ? handleChangeSpeechSetting({
                      openAISpeechModel: event.target.value,
                    })
                  : setOpenAISpeechModel(event.target.value)
              }
            >
              <option value="tts-1">TTS</option>
              <option value="tts-1-hd">{"TTS HD "}</option>
            </CompactSelectField>
          </div>
          <div className="space-y-2">
            <SliderFieldLabel>
              <div>
                <Trans
                  id="Speed: {0}"
                  values={{
                    0: speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed,
                  }}
                />
              </div>
              <ResetSpeechSettingButton
                elementId="settings-openai-speech-speed-reset-button"
                settingName="openAISpeechSpeed"
                handleChangeSpeechSetting={handleChangeSpeechSetting}
                onSaveValue={setOpenAISpeechSpeed}
              />
            </SliderFieldLabel>
            <div className="w-full">
              <RangeSlider
                data-element-id="settings-openai-speech-speed-input"
                type="range"
                className="appearance-none cursor-pointer transparent"
                min={0.25}
                max={4}
                step={0.05}
                value={speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed}
                onChange={(event) =>
                  handleChangeSpeechSetting
                    ? handleChangeSpeechSetting({
                        openAISpeechSpeed: event.target.value,
                      })
                    : setOpenAISpeechSpeed(event.target.value)
                }
              />
              <RangeEndLabels start={<Trans id="Slower" />} end={<Trans id="Faster" />} />
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
