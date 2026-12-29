import { Trans, useLingui } from "@lingui/react";

import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { v4 as uuidv4 } from "uuid";
import { PlusSolidIcon } from "../../shared/icons/libraryIcons.ts";

interface ElevenLabsCustomVoicesProps {
  elevenCustomVoices: any[];
  isDisabled: boolean;
  setElevenCustomVoices: (nextStateOrUpdater: any[] | ((previousState: any[]) => any[])) => void;
  elevenVoice: string;
  setElevenVoice: (nextStateOrUpdater: string | ((previousState: string) => string)) => void;
  voices: Record<string, any>[];
}

export function ElevenLabsCustomVoices({
  elevenCustomVoices,
  isDisabled,
  setElevenCustomVoices,
  elevenVoice,
  setElevenVoice,
  voices,
}: ElevenLabsCustomVoicesProps) {
  const { _: translate } = useLingui();
  return (
    <div className="space-y-1">
      <label className="font-semibold shrink-0">
        <Trans id="Custom Voices:" />
      </label>
      {elevenCustomVoices.map((elevenCustomVoice, index) => (
        <div
          data-element-id="settings-elevenlabs-custom-voice-item"
          data-element-key={elevenCustomVoice.id}
          className="flex items-center justify-center gap-2"
          key={elevenCustomVoice.id}
        >
          <RaisedTextField
            data-element-id="settings-elevenlabs-custom-voice-name-input"
            data-element-key={elevenCustomVoice.id}
            type="text"
            placeholder={translate("Name")}
            className="dark:border-gray-500"
            autoComplete="off"
            disabled={isDisabled}
            value={elevenCustomVoice.name}
            onChange={(event) => {
              const elevenCustomVoicesCopy = [...elevenCustomVoices];
              elevenCustomVoicesCopy[index].name = event.target.value;
              setElevenCustomVoices(elevenCustomVoicesCopy);
            }}
          />
          <RaisedTextField
            dir="ltr"
            data-element-id="settings-elevenlabs-custom-voice-id-input"
            data-element-key={elevenCustomVoice.id}
            type="text"
            placeholder={translate("Voice ID")}
            autoComplete="off"
            disabled={isDisabled}
            value={elevenCustomVoice.voice_id}
            onChange={(event) => {
              const elevenCustomVoicesCopy = [...elevenCustomVoices];
              elevenCustomVoicesCopy[index].voice_id = event.target.value;
              setElevenCustomVoices(elevenCustomVoicesCopy);
            }}
          />
          <ConfirmationButton
            data-element-id="settings-elevenlabs-custom-voice-remove-button"
            className="font-semibold text-red-500 min-w-[55px]"
            onConfirmed={() => {
              const elevenCustomVoicesCopy = [...elevenCustomVoices];
              elevenCustomVoicesCopy.splice(index, 1);
              setElevenCustomVoices(elevenCustomVoicesCopy);
              if (elevenVoice === elevenCustomVoices[index].voice_id) {
                setElevenVoice(voices[0]?.voice_id);
              }
            }}
          >
            <Trans id="Remove" />
          </ConfirmationButton>
        </div>
      ))}
      <div className="flex items-center justify-start gap-2 mt-2">
        <LinkButton
          data-element-id="settings-elevenlabs-add-custom-voice-button"
          onClick={() => {
            setElevenCustomVoices((previousElevenCustomVoices) => [
              ...previousElevenCustomVoices,
              {
                id: uuidv4(),
                name: "",
                voice_id: "",
              },
            ]);
          }}
          className="font-semibold flex items-center justify-start gap-2"
        >
          <PlusSolidIcon className="w-4 h-4" />{" "}
          <span>
            <Trans id="Add Custom Voice" />
          </span>
        </LinkButton>
      </div>
    </div>
  );
}
