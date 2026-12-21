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
import * as React from "react";
import { SettingsCharacterSpeechSourceSelect } from "../components/forms/SettingsCharacterSpeechSourceSelect.jsx";
import { Stack2 } from "../components/layout/Stack.jsx";
import { FieldLabel } from "../components/forms/Labels.jsx";
import { SettingsCharacterSpeechTestInput } from "../components/forms/SettingsCharacterSpeechTestInput.jsx";
export function SettingsCharacterSpeechSourceSelectView({
  isOrgAdmin,
  speechSettings,
  setSpeechSettings,
  showDisabledOption = true,
}) {
  let { _: _ } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    { speechSource, autoSpeech = false } = speechSettings || {},
    [showAdvanced, setShowAdvanced] = React.useState(false),
    [content, setContent] = React.useState(
      _({
        id: "u3pv-W",
      }),
    );
  return (
    <div className="mt-4">
      <div className="font-semibold mb-2">
        <Trans id="GPIMoy" />
      </div>
      <SettingsCharacterSpeechSourceSelect
        id="model"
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
            <Trans id="9r6uEg" />
          </option>
        ) : null}
        {"openai-text-to-speech" === speechSource ||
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
            <Trans id="lKxYcA" />
          </option>
        ) : null}
        {!isOrgAdmin && (
          <option value="browser">
            <Trans id="ZtCLxJ" />
          </option>
        )}
        {showDisabledOption ? (
          <option value="disabled">
            <Trans id="E_QGRL" />
          </option>
        ) : null}
      </SettingsCharacterSpeechSourceSelect>
      <div className="ps-4 mt-4 border-s-2 space-y-4 dark:border-zinc-600">
        {"elevenlabs" === speechSource ? (
          <ElevenLabsSpeechSettings
            showAdvanced={showAdvanced}
            setShowAdvanced={setShowAdvanced}
            speechSettings={speechSettings}
            handleChangeSpeechSetting={(value) =>
              setSpeechSettings({
                ...speechSettings,
                ...value,
              })
            }
            useOrgEndpoint={isOrgAdmin}
          />
        ) : "openai-text-to-speech" === speechSource ? (
          <OpenAISpeechSettings
            showAdvanced={showAdvanced}
            setShowAdvanced={setShowAdvanced}
            speechSettings={speechSettings}
            handleChangeSpeechSetting={(value) =>
              setSpeechSettings({
                ...speechSettings,
                ...value,
              })
            }
          />
        ) : "browser" === speechSource ? (
          <BrowserSpeechSettings
            speechSettings={speechSettings}
            handleChangeSpeechSetting={(value) =>
              setSpeechSettings({
                ...speechSettings,
                ...value,
              })
            }
          />
        ) : null}
        {"disabled" === speechSource ||
        ("browser" === speechSource && isOrgAdmin) ? null : (
          <Stack2>
            <FieldLabel>
              <Trans id="oRX7OJ" />
            </FieldLabel>
            <SettingsCharacterSpeechTestInput
              type="text"
              placeholder={_({
                id: "y8MW1k",
              })}
              autoComplete="off"
              value={content}
              onChange={(event) => setContent(event.target.value)}
            />
            <SpeechPlayer
              content={content}
              speechSettings={speechSettings}
              isOrgAdmin={isOrgAdmin}
            />
          </Stack2>
        )}
        {"disabled" !== speechSource && (
          <LabeledToggleSwitch
            data-element-id="character-speech-auto-play-toggle"
            label={_({
              id: "rXlXlr",
            })}
            enabled={autoSpeech}
            setEnabled={(value) => {
              setSpeechSettings({
                ...speechSettings,
                autoSpeech: value,
              });
            }}
          />
        )}
      </div>
    </div>
  );
}
