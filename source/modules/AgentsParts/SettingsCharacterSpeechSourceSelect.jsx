import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import "../Agents.jsx";
import { SpeechPlayer } from "../audio/SpeechPlayer.jsx";
import { BrowserSpeechSettings } from "../audio/BrowserSpeechSettings.jsx";
import { OpenAISpeechSettings } from "../audio/OpenAISpeechSettings.jsx";
import { ElevenLabsSpeechSettings } from "../audio/ElevenLabsSpeechSettings.jsx";
import {
  DEFAULT_SPEECH_SETTINGS,
  isChatFeatureEnabled,
} from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";

import { FieldLabel } from "../components/ui/FieldLabel.jsx";

import { CompactSelectField } from "../components/fields/CompactSelectField.jsx";
import { RaisedTextField } from "../components/fields/RaisedTextField.jsx";
import { TestAudioCard } from "./SettingsCharacterSpeechSourceSelectElements.jsx";
export function SettingsCharacterSpeechSourceSelect({
  isOrgAdmin,
  speechSettings,
  setSpeechSettings,
  showDisabledOption = true,
}) {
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
        {speechSource === "elevenlabs" ? (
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
            useOrgEndpoint={isOrgAdmin}
          />
        ) : speechSource === "openai-text-to-speech" ? (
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
        ) : speechSource === "browser" ? (
          <BrowserSpeechSettings
            speechSettings={speechSettings}
            handleChangeSpeechSetting={(changes) =>
              setSpeechSettings({
                ...speechSettings,
                ...changes,
              })
            }
          />
        ) : null}
        {speechSource === "disabled" ||
        (speechSource === "browser" && isOrgAdmin) ? null : (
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
              className="dark:border-gray-600"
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
