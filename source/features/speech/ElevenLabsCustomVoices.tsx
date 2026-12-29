import { Stack } from "../../shared/ui/Stack.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Trans, useLingui } from "@lingui/react";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { Row } from "../../shared/ui/Row.tsx";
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
  const { _ } = useLingui();
  return (
    <Stack space="1">
      <FieldLabel weight="semibold" fixed>
        <Trans id="_xJLUo" /* Custom Voices: */ />
      </FieldLabel>
      {elevenCustomVoices.map((elevenCustomVoice, index) => (
        <CenteredRow
          data-element-id="settings-elevenlabs-custom-voice-item"
          data-element-key={elevenCustomVoice.id}
          gap="2"
          key={elevenCustomVoice.id}
        >
          <RaisedTextField
            data-element-id="settings-elevenlabs-custom-voice-name-input"
            data-element-key={elevenCustomVoice.id}
            type="text"
            placeholder={_({
              id: "6YtxFj" /* Name */,
            })}
            lineColor="dark gray-500"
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
            placeholder={_({
              id: "3BQnyB" /* Voice ID */,
            })}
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
            weight="semibold"
            tone="error"
            className="min-w-[55px]"
            onConfirmed={() => {
              const elevenCustomVoicesCopy = [...elevenCustomVoices];
              elevenCustomVoicesCopy.splice(index, 1);
              setElevenCustomVoices(elevenCustomVoicesCopy);
              if (elevenVoice === elevenCustomVoices[index].voice_id) {
                setElevenVoice(voices[0]?.voice_id);
              }
            }}
          >
            <Trans id="t_YqKh" /* Remove */ />
          </ConfirmationButton>
        </CenteredRow>
      ))}
      <Row justify="start" gap="2" mt="2">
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
          weight="semibold"
          layout="rowStart"
          gap="2"
        >
          <PlusSolidIcon className="w-4 h-4" />{" "}
          <span>
            <Trans id="JRnw1i" /* Add Custom Voice */ />
          </span>
        </LinkButton>
      </Row>
    </Stack>
  );
}
