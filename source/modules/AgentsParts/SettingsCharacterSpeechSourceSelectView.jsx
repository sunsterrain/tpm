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
export function SettingsCharacterSpeechSourceSelectView({
  isOrgAdmin,
  speechSettings,
  setSpeechSettings,
  showDisabledOption = true,
}) {
  let { _: a } = useLingui(),
    r = useChatRuntimeContext(),
    { speechSource, autoSpeech = false } = speechSettings || {},
    [showAdvanced, setShowAdvanced] = React.useState(false),
    [content, setContent] = React.useState(
      a({
        id: "u3pv-W",
      }),
    );
  return (
    <div className="mt-4">
      <div className="font-semibold mb-2">
        <Trans id="GPIMoy" />
      </div>
      <select
        data-element-id="settings-character-speech-source-select"
        id="model"
        className="block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 dark:text-white dark:bg-zinc-700 ring-1 ring-inset ring-gray-300 dark:ring-gray-600 dark:focus:ring-blue-600 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
        value={speechSource}
        onChange={(e) => {
          setSpeechSettings({
            ...DEFAULT_SPEECH_SETTINGS,
            speechSource: e.target.value,
          });
        }}
      >
        {isOrgAdmin ||
        !r.serverHostConfig?.managed ||
        isChatFeatureEnabled(
          "useElevenLabsTextToSpeech",
          r.serverHostConfig?.chatFeatures,
        ) ? (
          <option value="elevenlabs">
            <Trans id="9r6uEg" />
          </option>
        ) : null}
        {"openai-text-to-speech" === speechSource ||
        (!isOrgAdmin &&
          (!r.serverHostConfig?.managed ||
            isChatFeatureEnabled(
              "useOpenAITextToSpeech",
              r.serverHostConfig?.chatFeatures,
            ))) ||
        (isOrgAdmin &&
          isChatFeatureEnabled(
            "useOpenAITextToSpeech",
            r.serverHostConfig?.chatFeatures,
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
      </select>
      <div className="ps-4 mt-4 border-s-2 space-y-4 dark:border-zinc-600">
        {"elevenlabs" === speechSource ? (
          <ElevenLabsSpeechSettings
            showAdvanced={showAdvanced}
            setShowAdvanced={setShowAdvanced}
            speechSettings={speechSettings}
            handleChangeSpeechSetting={(e) =>
              setSpeechSettings({
                ...speechSettings,
                ...e,
              })
            }
            useOrgEndpoint={isOrgAdmin}
          />
        ) : "openai-text-to-speech" === speechSource ? (
          <OpenAISpeechSettings
            showAdvanced={showAdvanced}
            setShowAdvanced={setShowAdvanced}
            speechSettings={speechSettings}
            handleChangeSpeechSetting={(e) =>
              setSpeechSettings({
                ...speechSettings,
                ...e,
              })
            }
          />
        ) : "browser" === speechSource ? (
          <BrowserSpeechSettings
            speechSettings={speechSettings}
            handleChangeSpeechSetting={(e) =>
              setSpeechSettings({
                ...speechSettings,
                ...e,
              })
            }
          />
        ) : null}
        {"disabled" === speechSource ||
        ("browser" === speechSource && isOrgAdmin) ? null : (
          <div className="space-y-2">
            <label className="font-semibold shrink-0">
              <Trans id="oRX7OJ" />
            </label>
            <input
              data-element-id="settings-character-speech-test-input"
              type="text"
              placeholder={a({
                id: "y8MW1k",
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 dark:border-gray-600"
              autoComplete="off"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <SpeechPlayer
              content={content}
              speechSettings={speechSettings}
              isOrgAdmin={isOrgAdmin}
            />
          </div>
        )}
        {"disabled" !== speechSource && (
          <LabeledToggleSwitch
            data-element-id="character-speech-auto-play-toggle"
            label={a({
              id: "rXlXlr",
            })}
            enabled={autoSpeech}
            setEnabled={(e) => {
              setSpeechSettings({
                ...speechSettings,
                autoSpeech: e,
              });
            }}
          />
        )}
      </div>
    </div>
  );
}
