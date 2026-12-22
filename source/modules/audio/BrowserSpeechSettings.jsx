import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { createPersistedState } from "../LocalState.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { RangeSlider } from "../components/ui/RangeSlider.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { UnderlineButton } from "../components/common/UnderlineButton.jsx";
import { RangeEndLabels } from "../components/blocks/RangeEndLabels.jsx";
let useBrowserVoice = createPersistedState("useBrowserVoice"),
  useBrowserVoiceRate = createPersistedState("useBrowserVoiceRate"),
  useBrowserVoicePitch = createPersistedState("useBrowserVoicePitch");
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
        <CenteredRow gap="2">
          <FieldLabel weight="semibold" fixed>
            <Trans id="cKuv8v" />
          </FieldLabel>
          <SelectField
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
          </SelectField>
        </CenteredRow>
        <Stack textSize="xs">
          <Trans id="CvvaRA" />
        </Stack>
      </Stack>
      <Stack space="2">
        <FieldLabel weight="semibold" fixed layout="rowBetween" gap="2">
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
        </FieldLabel>
        <Stack fullWidth>
          <RangeSlider
            data-element-id="settings-browser-speech-rate-input"
            type="range"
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
          <RangeEndLabels
            start={<Trans id="w625t8" />}
            end={<Trans id="qmIOJX" />}
          />
        </Stack>
      </Stack>
      <Stack space="2">
        <FieldLabel weight="semibold" fixed layout="rowBetween" gap="2">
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
        </FieldLabel>
        <Stack fullWidth>
          <RangeSlider
            data-element-id="settings-browser-speech-pitch-input"
            type="range"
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
          <RangeEndLabels
            start={<Trans id="pdO539" />}
            end={<Trans id="bgYTxy" />}
          />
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
