import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { createPersistedState } from "../LocalState.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { RangeSlider } from "../components/ui/RangeSlider.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { UnderlineButton } from "../components/common/UnderlineButton.jsx";
import { RangeEndLabels } from "../components/blocks/RangeEndLabels.jsx";
import { Box } from "../components/ui/Box.jsx";
const useBrowserVoice = createPersistedState("useBrowserVoice");
const useBrowserVoiceRate = createPersistedState("useBrowserVoiceRate");
const useBrowserVoicePitch = createPersistedState("useBrowserVoicePitch");
function BrowserSpeechSettings({ speechSettings, handleChangeSpeechSetting }) {
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const [items, setItems] = useState([]);
  const [browserVoice, setBrowserVoice] = useBrowserVoice();
  const [browserVoiceRate, setBrowserVoiceRate] = useBrowserVoiceRate(1);
  const [browserVoicePitch, setBrowserVoicePitch] = useBrowserVoicePitch(1);
  useEffect(() => {
    if ("speechSynthesis" in window) {
      setIsSpeechSupported(true);
      handleVoiceschanged();
      if (window.speechSynthesis && window.speechSynthesis.addEventListener) {
        window.speechSynthesis.addEventListener(
          "voiceschanged",
          handleVoiceschanged,
        );
      }
      return () => {
        if (
          window.speechSynthesis &&
          window.speechSynthesis.removeEventListener
        ) {
          window.speechSynthesis.removeEventListener(
            "voiceschanged",
            handleVoiceschanged,
          );
        }
      };
    }
  }, []);
  const handleVoiceschanged = () => {
    setItems(
      speechSynthesis.getVoices().map((voice) => ({
        voiceURI: voice.voiceURI,
        name: voice.name,
        lang: voice.lang,
      })),
    );
  };
  return isSpeechSupported ? (
    <Stack space="4">
      <Stack space="2">
        <CenteredRow gap="2">
          <FieldLabel weight="semibold" fixed>
            <Trans id="cKuv8v" /* Voice: */ />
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
          <Trans
            id="CvvaRA" /* Note: some voices have different character limits. */
          />
        </Stack>
      </Stack>
      <Stack space="2">
        <FieldLabel weight="semibold" fixed layout="rowBetween" gap="2">
          <div>
            <Trans
              id="TAocpQ"
              /* Rate: {0} */ values={{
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
            <Trans id="qRsPIT" /* Set default */ />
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
            start={<Trans id="w625t8" /* Slower */ />}
            end={<Trans id="qmIOJX" /* Faster */ />}
          />
        </Stack>
      </Stack>
      <Stack space="2">
        <FieldLabel weight="semibold" fixed layout="rowBetween" gap="2">
          <Trans
            id="PBh8Vb"
            /* Pitch: {0} */ values={{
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
            <Trans id="qRsPIT" /* Set default */ />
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
            start={<Trans id="pdO539" /* Lower */ />}
            end={<Trans id="bgYTxy" /* Higher */ />}
          />
        </Stack>
      </Stack>
    </Stack>
  ) : (
    <Box
      padding="4"
      textAlign="center"
      tone="captionGray"
      className="text-red-500"
    >
      <Trans
        id="Wzyks2" /* Your browser does not support speech synthesis. */
      />
    </Box>
  );
}
export { BrowserSpeechSettings };
