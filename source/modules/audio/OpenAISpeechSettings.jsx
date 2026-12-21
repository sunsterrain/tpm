import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as LodashCapitalize from "lodash/capitalize";
import { LocalState } from "../LocalState.jsx";
import { OPENAI_SPEECH_VOICES } from "../ChatUtilities.jsx";
import { Stack2, Stack4 } from "../components/layout/Stack.jsx";
import { FieldLabel } from "../components/forms/Labels.jsx";
import { SettingsOpenaiSpeechVoiceSelect } from "../components/forms/SettingsOpenaiSpeechVoiceSelect.jsx";
import {
  LinkIconButton,
  UnderlineButton,
} from "../components/buttons/TextButtons.jsx";
import { SettingsOpenaiSpeechModelSelect } from "../components/forms/SettingsOpenaiSpeechModelSelect.jsx";
import { RangeInput } from "../components/forms/Inputs.jsx";
let useOpenAISpeechVoice = LocalState("useOpenAISpeechVoice"),
  useOpenAISpeechModel = LocalState("useOpenAISpeechModel"),
  useOpenAISpeechSpeed = LocalState("useOpenAISpeechSpeed");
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
    <Stack4>
      <div className=" flex items-center justify-center gap-2">
        <FieldLabel>
          <Trans id="cKuv8v" />
        </FieldLabel>
        <SettingsOpenaiSpeechVoiceSelect
          id="model"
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
              {(0, LodashCapitalize.default)(item)}
            </option>
          ))}
        </SettingsOpenaiSpeechVoiceSelect>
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
      </div>
      {showAdvanced ? (
        <ReactJsxRuntime.Fragment>
          <Stack2>
            <FieldLabel>
              <Trans id="hDkkvu" />
            </FieldLabel>
            <SettingsOpenaiSpeechModelSelect
              id="model"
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
            </SettingsOpenaiSpeechModelSelect>
          </Stack2>
          <Stack2>
            <label className="font-semibold shrink-0 flex items-center justify-between gap-2">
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
            </label>
            <div className="w-full">
              <RangeInput
                data-element-id="settings-openai-speech-speed-input"
                type="range"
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
              <div className="text-gray-500 text-xs flex items-center justify-between">
                <div>
                  <Trans id="w625t8" />
                </div>
                <div>
                  <Trans id="qmIOJX" />
                </div>
              </div>
            </div>
          </Stack2>
        </ReactJsxRuntime.Fragment>
      ) : null}
    </Stack4>
  );
}
export { OpenAISpeechSettings };
