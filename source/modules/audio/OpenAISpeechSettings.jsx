import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as LodashCapitalize from "lodash/capitalize";
import { LocalState } from "../LocalState.jsx";
import { OPENAI_SPEECH_VOICES } from "../ChatUtilities.jsx";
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
    <div className="space-y-4">
      <div className=" flex items-center justify-center gap-2">
        <label className="font-semibold shrink-0">
          <Trans id="cKuv8v" />
        </label>
        <select
          data-element-id="settings-openai-speech-voice-select"
          id="model"
          className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
          value={speechSettings?.openAISpeechVoice ?? openAISpeechVoice}
          onChange={(e) =>
            handleChangeSpeechSetting
              ? handleChangeSpeechSetting({
                  openAISpeechVoice: e.target.value,
                })
              : setOpenAISpeechVoice(e.target.value)
          }
        >
          {OPENAI_SPEECH_VOICES.map((e) => (
            <option value={e} className="capitalize" key={e}>
              {(0, LodashCapitalize.default)(e)}
            </option>
          ))}
        </select>
        {showAdvanced ? (
          <button
            data-element-id="settings-openai-speech-hide-advanced-button"
            className="text-blue-500 flex-shrink-0"
            onClick={() => setShowAdvanced(false)}
          >
            <Trans id="A-GCyx" />
          </button>
        ) : (
          <button
            data-element-id="settings-openai-speech-show-advanced-button"
            className="text-blue-500 flex-shrink-0"
            onClick={() => setShowAdvanced(true)}
          >
            <Trans id="NFIOKv" />
          </button>
        )}
      </div>
      {showAdvanced ? (
        <ReactJsxRuntime.Fragment>
          <div className="space-y-2">
            <label className="font-semibold shrink-0">
              <Trans id="hDkkvu" />
            </label>
            <select
              data-element-id="settings-openai-speech-model-select"
              id="model"
              className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              value={speechSettings?.openAISpeechModel ?? openAISpeechModel}
              onChange={(e) =>
                handleChangeSpeechSetting
                  ? handleChangeSpeechSetting({
                      openAISpeechModel: e.target.value,
                    })
                  : setOpenAISpeechModel(e.target.value)
              }
            >
              <option value="tts-1">TTS</option>
              <option value="tts-1-hd">{"TTS HD "}</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="font-semibold shrink-0 flex items-center justify-between gap-2">
              <div>
                <Trans
                  id="UHgcpG"
                  values={{
                    0: speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed,
                  }}
                />
              </div>
              <button
                data-element-id="settings-openai-speech-speed-reset-button"
                onClick={() =>
                  handleChangeSpeechSetting
                    ? handleChangeSpeechSetting({
                        openAISpeechSpeed: 1,
                      })
                    : setOpenAISpeechSpeed(1)
                }
                className="text-blue-500 hover:underline"
              >
                <Trans id="qRsPIT" />
              </button>
            </label>
            <div className="w-full">
              <input
                data-element-id="settings-openai-speech-speed-input"
                type="range"
                className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
                min={0.25}
                max={4}
                step={0.05}
                value={speechSettings?.openAISpeechSpeed ?? openAISpeechSpeed}
                onChange={(e) =>
                  handleChangeSpeechSetting
                    ? handleChangeSpeechSetting({
                        openAISpeechSpeed: e.target.value,
                      })
                    : setOpenAISpeechSpeed(e.target.value)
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
          </div>
        </ReactJsxRuntime.Fragment>
      ) : null}
    </div>
  );
}
export { OpenAISpeechSettings };
