import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { SpeechPlayerApi as SpeechPlayerApiImport } from "./SpeechPlayer.jsx";
import { LabeledToggleSwitchApi as LabeledToggleSwitchApiImport } from "../ui/LabeledToggleSwitch.jsx";
import { BrowserSpeechSettingsApi as BrowserSpeechSettingsApiImport } from "./BrowserSpeechSettings.jsx";
import { OpenAISpeechSettingsApi as OpenAISpeechSettingsApiImport } from "./OpenAISpeechSettings.jsx";
import { ElevenLabsSpeechSettingsApi as ElevenLabsSpeechSettingsApiImport } from "./ElevenLabsSpeechSettings.jsx";
import { SpeechPlayerSection1 as SpeechPlayerSection1Import } from "./SpeechPlayer.jsx";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { MountEffectHookApi as MountEffectHookApiImport } from "../ui/MountEffectHook.jsx";
let SpeechVolumeSettingsApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  LinguiCore = LinguiCoreImport,
  React = ReactImport,
  SpeechPlayerApi = SpeechPlayerApiImport,
  LabeledToggleSwitchApi = LabeledToggleSwitchApiImport,
  BrowserSpeechSettingsApi = BrowserSpeechSettingsApiImport,
  OpenAISpeechSettingsApi = OpenAISpeechSettingsApiImport,
  ElevenLabsSpeechSettingsApi = ElevenLabsSpeechSettingsApiImport,
  SpeechPlayerSection1 = SpeechPlayerSection1Import;
function SpeechVolumeSettingView() {
  let [e, l] = (0, SpeechPlayerSection1.U)(),
    i = Math.round(100 * e);
  return <div className={"space-y-2"} data-element-id={"speech-volume-setting"}>
      {[<label className={"font-semibold shrink-0 flex items-center justify-between gap-2"}>
          {[<div>
              {<LinguiReact.O id={"gX-Tvp"} values={{
          volumePercent: i
        }} />}
            </div>, <button data-element-id={"settings-speech-volume-reset-button"} type={"button"} onClick={() => l(SpeechPlayerSection1.Z)} className={"text-blue-500 hover:underline"}>
              {<LinguiReact.O id={"qRsPIT"} />}
            </button>]}
        </label>, <div className={"w-full"}>
          {[<input data-element-id={"settings-speech-volume-input"} type={"range"} aria-label={LinguiCore.f._({
        id: "tmbEZW"
      })} className={"transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"} min={0} max={1} step={0.05} value={e} onChange={e => l(Number(e.target.value))} />, <div className={"text-gray-500 text-xs flex items-center justify-between"}>
              {[<div>{<LinguiReact.O id={"Su3rKN"} />}</div>, <div>{<LinguiReact.O id={"HOcUcI"} />}</div>]}
            </div>]}
        </div>]}
    </div>;
}
var LocalStateApi = LocalStateApiImport,
  MountEffectHookApi = MountEffectHookApiImport;
let useSpeechSource = (0, LocalStateApi.f)("useSpeechSource"),
  useAutoSpeech = (0, LocalStateApi.f)("useAutoSpeech"),
  useShowPlayButton = (0, LocalStateApi.f)("useShowPlayButton");
SpeechVolumeSettingsApi = {
  f: function ({
    showOpenAI = true,
    showElevenLabs = true
  }) {
    let [speechSource, setSpeechSource] = useSpeechSource("disabled"),
      [showAdvanced, setShowAdvanced] = (0, React.useState)(false),
      [content, setContent] = (0, React.useState)(LinguiCore.f._({
        id: "u3pv-W"
      })),
      [showPlayButton, setShowPlayButton] = useShowPlayButton(false),
      [autoSpeech, setAutoSpeech] = useAutoSpeech(false);
    return (0, MountEffectHook)(() => {
      "openai-text-to-speech" !== speechSource || showOpenAI || setSpeechSource("disabled"), "elevenlabs" !== speechSource || showElevenLabs || setSpeechSource("disabled");
    }), <div className={"space-y-4"}>
          {[<div className={"flex items-center justify-center gap-2"}>
              {[<label className={"font-semibold shrink-0"}>
                  {<LinguiReact.O id={"GPIMoy"} />}
                </label>, <select data-element-id={"settings-speech-source-select"} id={"model"} className={"block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"} value={speechSource} onChange={e => setSpeechSource(e.target.value)}>
                  {[showElevenLabs ? <option value={"elevenlabs"}>
                        {<LinguiReact.O id={"9r6uEg"} />}
                      </option> : null, showOpenAI ? <option value={"openai-text-to-speech"}>
                        {<LinguiReact.O id={"lKxYcA"} />}
                      </option> : null, <option value={"browser"}>{<LinguiReact.O id={"ZtCLxJ"} />}</option>, <option value={"disabled"}>{<LinguiReact.O id={"E_QGRL"} />}</option>]}
                </select>]}
            </div>, <h3 className={"text-lg font-semibold"}>
              {<LinguiReact.O id={"M7vN5_"} />}
            </h3>, "elevenlabs" === speechSource ? <ElevenLabsSpeechSettingsApi.f showAdvanced={showAdvanced} setShowAdvanced={setShowAdvanced} /> : "openai-text-to-speech" === speechSource ? <OpenAISpeechSettingsApi.f showAdvanced={showAdvanced} setShowAdvanced={setShowAdvanced} /> : "browser" === speechSource ? <BrowserSpeechSettingsApi.f /> : <div className={"space-y-4"}>
                {<div className={"text-center text-gray-500 text-orange-500"}>
                    {<LinguiReact.O id={"M-BBlf"} />}
                  </div>}
              </div>, "disabled" === speechSource ? null : <SpeechVolumeSettingView />, "disabled" === speechSource ? null : <div className={"space-y-2"}>
                {[<label className={"font-semibold shrink-0"}>
                    {<LinguiReact.O id={"oRX7OJ"} />}
                  </label>, <input data-element-id={"settings-speech-test-input"} type={"text"} placeholder={LinguiCore.f._({
          id: "y8MW1k"
        })} className={"w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-500 dark:focus:border-blue-600"} autoComplete={"off"} value={content} onChange={e => setContent(e.target.value)} />, <SpeechPlayerApi.f content={content} />]}
              </div>, <LabeledToggleSwitch data-element-id={"settings-speech-play-button-toggle"} label={LinguiCore.f._({
        id: "2xLA9y"
      })} enabled={showPlayButton} setEnabled={e => {
        setShowPlayButton(e), e || setAutoSpeech(false);
      }} />, showPlayButton ? <div className={"ps-4 border-s-2 dark:border-zinc-600"}>
                {<LabeledToggleSwitch data-element-id={"settings-speech-auto-play-toggle"} label={LinguiCore.f._({
          id: "rXlXlr"
        })} enabled={autoSpeech} setEnabled={setAutoSpeech} />}
              </div> : null]}
        </div>;
  }
};
export { SpeechVolumeSettingsApi };
