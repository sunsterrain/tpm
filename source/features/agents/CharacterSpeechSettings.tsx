import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.tsx";
import { SpeechPlayer } from "../speech/SpeechPlayer.tsx";
import { BrowserSpeechSettings } from "../speech/BrowserSpeechSettings.tsx";
import { OpenAISpeechSettings } from "../speech/OpenAISpeechSettings.tsx";
import { ElevenLabsSpeechSettings } from "../speech/ElevenLabsSpeechSettings.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { DEFAULT_SPEECH_SETTINGS } from "../settings/settingsDefaults.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import { TestAudioCard } from "./TestAudioCard.tsx";
import type { Dispatch, SetStateAction } from "react";

interface SpeechSourceSettingsProps {
  speechSource: any;
  showAdvanced: boolean;
  setShowAdvanced: Dispatch<SetStateAction<boolean>>;
  speechSettings: Record<string, any>;
  setSpeechSettings: (value: SetStateAction<Record<string, any>>) => void;
  isOrgAdmin: boolean;
}

function SpeechSourceSettings({
  speechSource,
  showAdvanced,
  setShowAdvanced,
  speechSettings,
  setSpeechSettings,
  isOrgAdmin,
}: SpeechSourceSettingsProps) {
  if (speechSource === "elevenlabs")
    return (
      <ElevenLabsSpeechSettings
        showAdvanced={showAdvanced}
        setShowAdvanced={setShowAdvanced}
        speechSettings={speechSettings}
        handleChangeSpeechSetting={(changes) =>
          setSpeechSettings({
            ...speechSettings,
            ...changes,
          })
        }
        isOrgAdmin={isOrgAdmin}
      />
    );
  if (speechSource === "openai-text-to-speech")
    return (
      <OpenAISpeechSettings
        showAdvanced={showAdvanced}
        setShowAdvanced={setShowAdvanced}
        speechSettings={speechSettings}
        handleChangeSpeechSetting={(changes) =>
          setSpeechSettings({
            ...speechSettings,
            ...changes,
          })
        }
      />
    );
  if (speechSource === "browser")
    return (
      <BrowserSpeechSettings
        speechSettings={speechSettings}
        handleChangeSpeechSetting={(changes) =>
          setSpeechSettings({
            ...speechSettings,
            ...changes,
          })
        }
      />
    );
  return null;
}

interface CharacterSpeechSettingsProps {
  isOrgAdmin: boolean;
  speechSettings: Record<string, any>;
  setSpeechSettings: (value: SetStateAction<Record<string, any>>) => void;
  showDisabledOption?: boolean;
}

export function CharacterSpeechSettings({
  isOrgAdmin,
  speechSettings,
  setSpeechSettings,
  showDisabledOption = true,
}: CharacterSpeechSettingsProps) {
  const { _ } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const { speechSource, autoSpeech = false } = speechSettings || {};
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [inputText, setInputText] = useState(
    _({
      id: "u3pv-W" /* Hello, this is the test audio for the AI assistant. */,
    }),
  );
  return (
    <Stack mt="4">
      <Stack weight="semibold" mb="2">
        <Trans id="GPIMoy" /* Speech API: */ />
      </Stack>
      <CompactSelectField
        data-element-id="settings-character-speech-source-select"
        id="model"
        variant="ringGrayDim"
        value={speechSource}
        onChange={(event) => {
          setSpeechSettings({
            ...DEFAULT_SPEECH_SETTINGS,
            speechSource: event.target.value,
          });
        }}
      >
        {isOrgAdmin ||
        !chatRuntimeContext.serverHostConfig?.managed ||
        isChatFeatureEnabled(
          "useElevenLabsTextToSpeech",
          chatRuntimeContext.serverHostConfig?.chatFeatures,
        ) ? (
          <option value="elevenlabs">
            <Trans id="9r6uEg" /* ElevenLabs (Beta) */ />
          </option>
        ) : null}
        {speechSource === "openai-text-to-speech" ||
        (!isOrgAdmin &&
          (!chatRuntimeContext.serverHostConfig?.managed ||
            isChatFeatureEnabled(
              "useOpenAITextToSpeech",
              chatRuntimeContext.serverHostConfig?.chatFeatures,
            ))) ||
        (isOrgAdmin &&
          isChatFeatureEnabled(
            "useOpenAITextToSpeech",
            chatRuntimeContext.serverHostConfig?.chatFeatures,
          )) ? (
          <option value="openai-text-to-speech">
            <Trans id="lKxYcA" /* OpenAI Text-to-speech */ />
          </option>
        ) : null}
        {!isOrgAdmin && (
          <option value="browser">
            <Trans id="ZtCLxJ" /* Browser (Web Speech API) */ />
          </option>
        )}
        {showDisabledOption ? (
          <option value="disabled">
            <Trans id="E_QGRL" /* Disabled */ />
          </option>
        ) : null}
      </CompactSelectField>
      <TestAudioCard>
        <SpeechSourceSettings
          speechSource={speechSource}
          showAdvanced={showAdvanced}
          setShowAdvanced={setShowAdvanced}
          speechSettings={speechSettings}
          setSpeechSettings={setSpeechSettings}
          isOrgAdmin={isOrgAdmin}
        />
        {speechSource === "disabled" || (speechSource === "browser" && isOrgAdmin) ? null : (
          <Stack space="2">
            <FieldLabel weight="semibold" fixed>
              <Trans id="oRX7OJ" /* Test audio: */ />
            </FieldLabel>
            <RaisedTextField
              data-element-id="settings-character-speech-test-input"
              type="text"
              placeholder={_({
                id: "y8MW1k" /* Example text... */,
              })}
              lineColor="dark gray-600"
              autoComplete="off"
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
            />
            <SpeechPlayer
              content={inputText}
              speechSettings={speechSettings}
              isOrgAdmin={isOrgAdmin}
            />
          </Stack>
        )}
        {speechSource !== "disabled" && (
          <LabeledToggleSwitch
            data-element-id="character-speech-auto-play-toggle"
            label={_({
              id: "rXlXlr" /* Auto play assistant messages */,
            })}
            enabled={autoSpeech}
            setEnabled={(autoSpeech) => {
              setSpeechSettings({
                ...speechSettings,
                autoSpeech,
              });
            }}
          />
        )}
      </TestAudioCard>
    </Stack>
  );
}
