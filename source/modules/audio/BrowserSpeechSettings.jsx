import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { LocalState } from "../LocalState.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Field } from "../components/ui/Field.jsx";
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
    <Stack space="4">
      <Stack space="2">
        <Stack layout="row" align="center" justify="center" gap="2">
          <FieldLabel weight="semibold" fixed>
            <Trans id="cKuv8v" />
          </FieldLabel>
          <Field
            as="select"
            data-element-id="settings-browser-speech-voice-select"
            id="model"
            variant="ringGrayDim"
            scale="selectCompact"
            rounded="md"
            layout="borderless"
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
          </Field>
        </Stack>
        <Stack textSize="xs">
          <Trans id="CvvaRA" />
        </Stack>
      </Stack>
      <Stack space="2">
        <FieldLabel weight="semibold" layout="rowBetween" gap="2" fixed>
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
        </FieldLabel>
        <Stack fullWidth>
          <Field
            as="input"
            data-element-id="settings-browser-speech-rate-input"
            type="range"
            variant="filled"
            scale="slider"
            rounded="lg"
            className="transparent cursor-pointer appearance-none"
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
          <Stack
            layout="row"
            align="center"
            justify="between"
            textSize="xs"
            className="text-gray-500"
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
      <Stack space="2">
        <FieldLabel weight="semibold" layout="rowBetween" gap="2" fixed>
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
        </FieldLabel>
        <Stack fullWidth>
          <Field
            as="input"
            data-element-id="settings-browser-speech-pitch-input"
            type="range"
            variant="filled"
            scale="slider"
            rounded="lg"
            className="transparent cursor-pointer appearance-none"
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
          <Stack
            layout="row"
            align="center"
            justify="between"
            textSize="xs"
            className="text-gray-500"
          >
            <div>
              <Trans id="pdO539" />
            </div>
            <div>
              <Trans id="bgYTxy" />
            </div>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  ) : (
    <div className="text-gray-500 p-4 text-center text-red-500">
      <Trans id="Wzyks2" />
    </div>
  );
}
export { BrowserSpeechSettings };
