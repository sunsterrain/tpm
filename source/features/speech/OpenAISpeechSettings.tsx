import { ResetSpeechSettingButton } from "./ResetSpeechSettingButton.tsx";
import { Trans } from "@lingui/react";
import capitalize from "lodash/capitalize";
import { OPENAI_SPEECH_VOICES } from "../settings/settingsDefaults.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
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
    <Stack space="4">
      <CenteredRow gap="2">
        <FieldLabel weight="semibold" fixed>
          <Trans id="cKuv8v" /* Voice: */ />
        </FieldLabel>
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
            <Trans id="A-GCyx" /* Hide Advanced */ />
          </LinkIconButton>
        ) : (
          <LinkIconButton
            data-element-id="settings-openai-speech-show-advanced-button"
            onClick={() => setShowAdvanced(true)}
          >
            <Trans id="NFIOKv" /* Advanced Options */ />
          </LinkIconButton>
        )}
      </CenteredRow>
      {showAdvanced ? (
        <>
          <Stack space="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="hDkkvu" /* Model: */ />
            </FieldLabel>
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
          </Stack>
          <Stack space="2">
            <SliderFieldLabel>
              <div>
                <Trans
                  id="UHgcpG"
                  /* Speed: {0} */ values={{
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
            <Stack fullWidth>
              <RangeSlider
                data-element-id="settings-openai-speech-speed-input"
                type="range"
                plainLook
                cursor="pointer"
                className="transparent"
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
              <RangeEndLabels
                start={<Trans id="w625t8" /* Slower */ />}
                end={<Trans id="qmIOJX" /* Faster */ />}
              />
            </Stack>
          </Stack>
        </>
      ) : null}
    </Stack>
  );
}
