import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as LodashCapitalize from "lodash/capitalize";
import { LocalState } from "../LocalState.jsx";
import { OPENAI_SPEECH_VOICES } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { LinkIconButton } from "../components/common/LinkIconButton.jsx";
import { UnderlineButton } from "../components/common/UnderlineButton.jsx";
import { RangeInput } from "../components/common/RangeInput.jsx";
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
    <Stack space="4">
      <Stack layout="row" align="center" justify="center" gap="2">
        <FieldLabel weight="semibold" fixed>
          <Trans id="cKuv8v" />
        </FieldLabel>
        <select
          data-element-id="settings-openai-speech-voice-select"
          id="model"
          className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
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
        </select>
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
      </Stack>
      {showAdvanced ? (
        <ReactJsxRuntime.Fragment>
          <Stack space="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="hDkkvu" />
            </FieldLabel>
            <select
              data-element-id="settings-openai-speech-model-select"
              id="model"
              className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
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
            </select>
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
              <Stack
                className="text-gray-500"
                textSize="xs"
                layout="row"
                align="center"
                justify="between"
              >
                <div>
                  <Trans id="w625t8" />
                </div>
                <div>
                  <Trans id="qmIOJX" />
                </div>
              </Stack>
            </Stack>
          </Stack>
        </ReactJsxRuntime.Fragment>
      ) : null}
    </Stack>
  );
}
export { OpenAISpeechSettings };
