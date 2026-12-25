import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { Trans, useLingui } from "@lingui/react";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.jsx";
import uniqBy from "lodash/uniqBy";
import { LinkIconButton } from "./ui/LinkIconButton.jsx";

export function ElevenLabsVoicePicker({
  speechSettings,
  elevenVoice,
  handleChangeSpeechSetting,
  setElevenVoice,
  elevenCustomVoices,
  voices,
  showAdvanced,
  setShowAdvanced,
}) {
  const { _ } = useLingui();
  return (
    <CenteredRow gap="2">
      <FieldLabel weight="semibold" fixed>
        <Trans id="cKuv8v" /* Voice: */ />
      </FieldLabel>
      <CompactSelectField
        data-element-id="settings-elevenlabs-voice-select"
        id="model"
        value={speechSettings?.elevenVoice ?? elevenVoice}
        onChange={(event) =>
          handleChangeSpeechSetting
            ? handleChangeSpeechSetting({
                elevenVoice: event.target.value,
              })
            : setElevenVoice(event.target.value)
        }
      >
        {uniqBy(
          [
            ...elevenCustomVoices,
            ...voices,
            {
              voice_id: elevenVoice,
            },
          ],
          "voice_id",
        )
          .filter((item) => item.voice_id)
          .map(({ voice_id, name }) => (
            <option value={voice_id} key={voice_id}>
              {name ||
                _({
                  id: "e6ecnA" /* Custom ({voiceID}) */,
                  values: {
                    voiceID: voice_id,
                  },
                })}
            </option>
          ))}
      </CompactSelectField>
      {showAdvanced ? (
        <LinkIconButton
          data-element-id="settings-elevenlabs-hide-advanced-button"
          onClick={() => setShowAdvanced(false)}
        >
          <Trans id="A-GCyx" /* Hide Advanced */ />
        </LinkIconButton>
      ) : (
        <LinkIconButton
          data-element-id="settings-elevenlabs-show-advanced-button"
          onClick={() => setShowAdvanced(true)}
        >
          <Trans id="NFIOKv" /* Advanced Options */ />
        </LinkIconButton>
      )}
    </CenteredRow>
  );
}
