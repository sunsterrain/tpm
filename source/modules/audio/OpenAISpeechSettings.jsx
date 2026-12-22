import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import capitalize from "lodash/capitalize";
import { createPersistedState } from "../LocalState.jsx";
import { OPENAI_SPEECH_VOICES } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { RangeSlider } from "../components/ui/RangeSlider.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { LinkIconButton } from "../components/common/LinkIconButton.jsx";
import { UnderlineButton } from "../components/common/UnderlineButton.jsx";
import { RangeEndLabels } from "../components/blocks/RangeEndLabels.jsx";
let useOpenAISpeechVoice = createPersistedState("useOpenAISpeechVoice"),
  useOpenAISpeechModel = createPersistedState("useOpenAISpeechModel"),
  useOpenAISpeechSpeed = createPersistedState("useOpenAISpeechSpeed");
function OpenAISpeechSettings({
  showAdvanced,
  setShowAdvanced,
  speechSettings,
  handleChangeSpeechSetting,
}) {
  let [openAISpeechVoice, setOpenAISpeechVoice] = useOpenAISpeechVoice(),
    [openAISpeechModel, setOpenAISpeechModel] = useOpenAISpeechModel(),
    [openAISpeechSpeed, setOpenAISpeechSpeed] = useOpenAISpeechSpeed(1);
  return (
    <Stack space="4">
      <CenteredRow gap="2">
        <FieldLabel weight="semibold" fixed>
          <Trans id="cKuv8v" />
        </FieldLabel>
        <SelectField
          data-element-id="settings-openai-speech-voice-select"
          id="model"
          variant="ringGrayPlain"
          scale="selectCompact"
          rounded="md"
          layout="borderless"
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
        </SelectField>
        {showAdvanced ? (
          <LinkIconButton
            data-element-id="settings-openai-speech-hide-advanced-button"
            onClick={() => setShowAdvanced(false)}
          >
            <Trans id="A-GCyx" />
          </LinkIconButton>
        ) : (
          <LinkIconButton
            data-element-id="settings-openai-speech-show-advanced-button"
            onClick={() => setShowAdvanced(true)}
          >
            <Trans id="NFIOKv" />
          </LinkIconButton>
        )}
      </CenteredRow>
      {showAdvanced ? (
        <>
          <Stack space="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="hDkkvu" />
            </FieldLabel>
            <SelectField
              data-element-id="settings-openai-speech-model-select"
              id="model"
              variant="ringGrayPlain"
              scale="selectCompact"
              rounded="md"
              layout="borderless"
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
            </SelectField>
          </Stack>
          <Stack space="2">
            <FieldLabel weight="semibold" fixed layout="rowBetween" gap="2">
              <div>
                <Trans
                  id="UHgcpG"
                  values={{
                    0: speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed,
                  }}
                />
              </div>
              <UnderlineButton
                data-element-id="settings-openai-speech-speed-reset-button"
                onClick={() =>
                  handleChangeSpeechSetting
                    ? handleChangeSpeechSetting({
                        openAISpeechSpeed: 1,
                      })
                    : setOpenAISpeechSpeed(1)
                }
              >
                <Trans id="qRsPIT" />
              </UnderlineButton>
            </FieldLabel>
            <Stack fullWidth>
              <RangeSlider
                data-element-id="settings-openai-speech-speed-input"
                type="range"
                className="transparent cursor-pointer appearance-none"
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
                start={<Trans id="w625t8" />}
                end={<Trans id="qmIOJX" />}
              />
            </Stack>
          </Stack>
        </>
      ) : null}
    </Stack>
  );
}
export { OpenAISpeechSettings };
