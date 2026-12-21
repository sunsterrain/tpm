import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { LocalState } from "../LocalState.jsx";
import { Stack2, Stack4 } from "../components/layout/Stack.jsx";
import { FieldLabel } from "../components/forms/Labels.jsx";
import { SettingsBrowserSpeechVoiceSelect } from "../components/forms/SettingsBrowserSpeechVoiceSelect.jsx";
import { UnderlineButton } from "../components/buttons/TextButtons.jsx";
import { RangeInput } from "../components/forms/Inputs.jsx";
let useBrowserVoice = LocalState("useBrowserVoice"),
  useBrowserVoiceRate = LocalState("useBrowserVoiceRate"),
  useBrowserVoicePitch = LocalState("useBrowserVoicePitch");
function BrowserSpeechSettings({ speechSettings, handleChangeSpeechSetting }) {
  let [flag, setFlag] = React.useState(false),
    [items, setItems] = React.useState([]),
    [browserVoice, setBrowserVoice] = useBrowserVoice(),
    [browserVoiceRate, setBrowserVoiceRate] = useBrowserVoiceRate(1),
    [browserVoicePitch, setBrowserVoicePitch] = useBrowserVoicePitch(1);
  React.useEffect(() => {
    if ("speechSynthesis" in window) {
      setFlag(true);
      handleVoiceschanged();
      window.speechSynthesis &&
        window.speechSynthesis.addEventListener &&
        window.speechSynthesis.addEventListener(
          "voiceschanged",
          handleVoiceschanged,
        );
      return () => {
        window.speechSynthesis &&
          window.speechSynthesis.removeEventListener &&
          window.speechSynthesis.removeEventListener(
            "voiceschanged",
            handleVoiceschanged,
          );
      };
    }
  }, []);
  let handleVoiceschanged = () => {
    setItems(
      speechSynthesis.getVoices().map((item) => ({
        voiceURI: item.voiceURI,
        name: item.name,
        lang: item.lang,
      })),
    );
  };
  return flag ? (
    <Stack4>
      <Stack2>
        <div className=" flex items-center justify-center gap-2">
          <FieldLabel>
            <Trans id="cKuv8v" />
          </FieldLabel>
          <SettingsBrowserSpeechVoiceSelect
            id="model"
            value={speechSettings?.browserVoice ?? browserVoice}
            onChange={(event) =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoice: event.target.value,
                  })
                : setBrowserVoice(event.target.value)
            }
          >
            {items.map((item) => (
              <option value={item.voiceURI} key={item.voiceURI}>
                {item.name}
                {" ("}
                {item.lang})
              </option>
            ))}
          </SettingsBrowserSpeechVoiceSelect>
        </div>
        <div className="text-xs">
          <Trans id="CvvaRA" />
        </div>
      </Stack2>
      <Stack2>
        <label className="font-semibold shrink-0 flex items-center justify-between gap-2">
          <div>
            <Trans
              id="TAocpQ"
              values={{
                0: speechSettings?.browserVoiceRate ?? browserVoiceRate,
              }}
            />
          </div>
          <UnderlineButton
            data-element-id="settings-browser-speech-rate-reset-button"
            onClick={() =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoiceRate: 1,
                  })
                : setBrowserVoiceRate(1)
            }
          >
            <Trans id="qRsPIT" />
          </UnderlineButton>
        </label>
        <div className="w-full">
          <RangeInput
            data-element-id="settings-browser-speech-rate-input"
            type="range"
            min={0}
            max={2}
            step={0.1}
            value={speechSettings?.browserVoiceRate ?? browserVoiceRate}
            onChange={(event) =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoiceRate: event.target.value,
                  })
                : setBrowserVoiceRate(event.target.value)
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
      <Stack2>
        <label className="font-semibold shrink-0 flex items-center justify-between gap-2">
          <Trans
            id="PBh8Vb"
            values={{
              0: speechSettings?.browserVoicePitch ?? browserVoicePitch,
            }}
          />
          <UnderlineButton
            data-element-id="settings-browser-speech-pitch-reset-button"
            onClick={() =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoicePitch: 1,
                  })
                : setBrowserVoicePitch(1)
            }
          >
            <Trans id="qRsPIT" />
          </UnderlineButton>
        </label>
        <div className="w-full">
          <RangeInput
            data-element-id="settings-browser-speech-pitch-input"
            type="range"
            min={0}
            max={2}
            step={0.1}
            value={speechSettings?.browserVoicePitch ?? browserVoicePitch}
            onChange={(event) =>
              handleChangeSpeechSetting
                ? handleChangeSpeechSetting({
                    browserVoicePitch: event.target.value,
                  })
                : setBrowserVoicePitch(event.target.value)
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
      </Stack2>
    </Stack4>
  ) : (
    <div className="text-gray-500 p-4 text-center text-red-500">
      <Trans id="Wzyks2" />
    </div>
  );
}
export { BrowserSpeechSettings };
