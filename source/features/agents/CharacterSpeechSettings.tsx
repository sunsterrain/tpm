import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.tsx";
import { SpeechPlayer } from "../speech/SpeechPlayer.tsx";
import { BrowserSpeechSettings } from "../speech/BrowserSpeechSettings.tsx";
import { OpenAISpeechSettings } from "../speech/OpenAISpeechSettings.tsx";
import { ElevenLabsSpeechSettings } from "../speech/ElevenLabsSpeechSettings.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { DEFAULT_SPEECH_SETTINGS } from "../settings/settingsDefaults.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useState, type Dispatch, type SetStateAction } from "react";

import { CompactSelectField } from "../../shared/ui/fields/CompactSelectField.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";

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
  const { _: translate } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const { speechSource, autoSpeech = false } = speechSettings || {};
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [inputText, setInputText] = useState(
    translate("Hello, this is the test audio for the AI assistant."),
  );
  return (
    <div className="mt-4">
      <div className="font-semibold mb-2">
        <Trans id="Speech API:" />
      </div>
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
            <Trans id="ElevenLabs (Beta)" />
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
            <Trans id="OpenAI Text-to-speech" />
          </option>
        ) : null}
        {!isOrgAdmin && (
          <option value="browser">
            <Trans id="Browser (Web Speech API)" />
          </option>
        )}
        {showDisabledOption ? (
          <option value="disabled">
            <Trans id="Disabled" />
          </option>
        ) : null}
      </CompactSelectField>
      <div className="space-y-4 mt-4 ps-4 border-s-2 dark:border-zinc-600">
        <SpeechSourceSettings
          speechSource={speechSource}
          showAdvanced={showAdvanced}
          setShowAdvanced={setShowAdvanced}
          speechSettings={speechSettings}
          setSpeechSettings={setSpeechSettings}
          isOrgAdmin={isOrgAdmin}
        />
        {speechSource === "disabled" || (speechSource === "browser" && isOrgAdmin) ? null : (
          <div className="space-y-2">
            <label className="font-semibold shrink-0">
              <Trans id="Test audio:" />
            </label>
            <RaisedTextField
              data-element-id="settings-character-speech-test-input"
              type="text"
              placeholder={translate("Example text...")}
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
          </div>
        )}
        {speechSource !== "disabled" && (
          <LabeledToggleSwitch
            data-element-id="character-speech-auto-play-toggle"
            label={translate("Auto play assistant messages")}
            enabled={autoSpeech}
            setEnabled={(autoSpeech) => {
              setSpeechSettings({
                ...speechSettings,
                autoSpeech,
              });
            }}
          />
        )}
      </div>
    </div>
  );
}
