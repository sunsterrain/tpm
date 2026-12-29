import { Trans, useLingui } from "@lingui/react";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";
import uniqBy from "lodash/uniqBy";
import { LinkIconButton } from "./ui/LinkIconButton.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ElevenLabsVoicePickerProps {
  speechSettings: Record<string, any> | undefined;
  elevenVoice: string | number | string[];
  handleChangeSpeechSetting?: (changes: { elevenVoice: any }) => void;
  setElevenVoice: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  elevenCustomVoices: any[];
  voices: Record<string, any>[];
  showAdvanced: boolean;
  setShowAdvanced: Dispatch<SetStateAction<boolean>>;
}

export function ElevenLabsVoicePicker({
  speechSettings,
  elevenVoice,
  handleChangeSpeechSetting,
  setElevenVoice,
  elevenCustomVoices,
  voices,
  showAdvanced,
  setShowAdvanced,
}: ElevenLabsVoicePickerProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex items-center justify-center gap-2">
      <label className="font-semibold shrink-0">
        <Trans id="Voice:" />
      </label>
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
          .filter((item: any) => item.voice_id)
          .map(({ voice_id, name }: { voice_id: any; name: boolean }) => (
            <option value={voice_id} key={voice_id}>
              {name ||
                translate("Custom ({voiceID})", {
                  voiceID: voice_id,
                })}
            </option>
          ))}
      </CompactSelectField>
      {showAdvanced ? (
        <LinkIconButton
          data-element-id="settings-elevenlabs-hide-advanced-button"
          onClick={() => setShowAdvanced(false)}
        >
          <Trans id="Hide Advanced" />
        </LinkIconButton>
      ) : (
        <LinkIconButton
          data-element-id="settings-elevenlabs-show-advanced-button"
          onClick={() => setShowAdvanced(true)}
        >
          <Trans id="Advanced Options" />
        </LinkIconButton>
      )}
    </div>
  );
}
