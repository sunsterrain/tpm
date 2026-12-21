import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { LocalState } from "../LocalState.jsx";
let useBrowserVoice = LocalState("useBrowserVoice"),
  useBrowserVoiceRate = LocalState("useBrowserVoiceRate"),
  useBrowserVoicePitch = LocalState("useBrowserVoicePitch");
function BrowserSpeechSettings({ speechSettings, handleChangeSpeechSetting }) {
  let [o, c] = React.useState(false),
    [u, d] = React.useState([]),
    [browserVoice, setBrowserVoice] = useBrowserVoice(),
    [browserVoiceRate, setBrowserVoiceRate] = useBrowserVoiceRate(1),
    [browserVoicePitch, setBrowserVoicePitch] = useBrowserVoicePitch(1);
  React.useEffect(() => {
    if ("speechSynthesis" in window) {
      c(true);
      g();
      window.speechSynthesis &&
        window.speechSynthesis.addEventListener &&
        window.speechSynthesis.addEventListener("voiceschanged", g);
      return () => {
        window.speechSynthesis &&
          window.speechSynthesis.removeEventListener &&
          window.speechSynthesis.removeEventListener("voiceschanged", g);
      };
    }
  }, []);
  let g = () => {
    d(
      speechSynthesis.getVoices().map((e) => ({
        voiceURI: e.voiceURI,
        name: e.name,
        lang: e.lang,
      })),
    );
  };
  return o ? (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className=" flex items-center justify-center gap-2">
          <label className="font-semibold shrink-0">
            <Trans id="cKuv8v" />
          </label>
          <select
            data-element-id="settings-browser-speech-voice-select"
            id="model"
            className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
            value={speechSettings?.browserVoice ?? browserVoice}
            onChange={(e) =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoice: e.target.value,
                  })
                : setBrowserVoice(e.target.value)
            }
          >
            {u.map((e) => (
              <option value={e.voiceURI} key={e.voiceURI}>
                {e.name}
                {" ("}
                {e.lang})
              </option>
            ))}
          </select>
        </div>
        <div className="text-xs">
          <Trans id="CvvaRA" />
        </div>
      </div>
      <div className="space-y-2">
        <label className="font-semibold shrink-0 flex items-center justify-between gap-2">
          <div>
            <Trans
              id="TAocpQ"
              values={{
                0: speechSettings?.browserVoiceRate ?? browserVoiceRate,
              }}
            />
          </div>
          <button
            data-element-id="settings-browser-speech-rate-reset-button"
            onClick={() =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoiceRate: 1,
                  })
                : setBrowserVoiceRate(1)
            }
            className="text-blue-500 hover:underline"
          >
            <Trans id="qRsPIT" />
          </button>
        </label>
        <div className="w-full">
          <input
            data-element-id="settings-browser-speech-rate-input"
            type="range"
            className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
            min={0}
            max={2}
            step={0.1}
            value={speechSettings?.browserVoiceRate ?? browserVoiceRate}
            onChange={(e) =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoiceRate: e.target.value,
                  })
                : setBrowserVoiceRate(e.target.value)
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
      <div className="space-y-2">
        <label className="font-semibold shrink-0 flex items-center justify-between gap-2">
          <Trans
            id="PBh8Vb"
            values={{
              0: speechSettings?.browserVoicePitch ?? browserVoicePitch,
            }}
          />
          <button
            data-element-id="settings-browser-speech-pitch-reset-button"
            onClick={() =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoicePitch: 1,
                  })
                : setBrowserVoicePitch(1)
            }
            className="text-blue-500 hover:underline"
          >
            <Trans id="qRsPIT" />
          </button>
        </label>
        <div className="w-full">
          <input
            data-element-id="settings-browser-speech-pitch-input"
            type="range"
            className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
            min={0}
            max={2}
            step={0.1}
            value={speechSettings?.browserVoicePitch ?? browserVoicePitch}
            onChange={(e) =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoicePitch: e.target.value,
                  })
                : setBrowserVoicePitch(e.target.value)
            }
          />
          <div className="text-gray-500 text-xs flex items-center justify-between">
            <div>
              <Trans id="pdO539" />
            </div>
            <div>
              <Trans id="bgYTxy" />
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="text-gray-500 p-4 text-center text-red-500">
      <Trans id="Wzyks2" />
    </div>
  );
}
export { BrowserSpeechSettings };
