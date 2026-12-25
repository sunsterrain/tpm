import { AgentPluginChoices } from "./AgentPluginChoices.jsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";

import { Trans } from "@lingui/react";
import { CharacterSpeechSettings } from "../CharacterSpeechSettings.jsx";

import { Column } from "../../../shared/ui/Column.jsx";

import { FormGroupCaption } from "../ui/FormGroupCaption.jsx";

function getSpeechSourceLabel(speechSettings, _) {
  if (speechSettings?.speechSource === "openai-text-to-speech")
    return _({
      id: "GAv_8X" /* OpenAI TTS */,
    });
  if (speechSettings?.speechSource === "elevenlabs")
    return _({
      id: "o2is_9" /* ElevenLabs TTS */,
    });
  if (speechSettings?.speechSource === "browser")
    return _({
      id: "NKHjNY" /* Browser TTS */,
    });
  return null;
}

export function AgentToolsAndSkills({
  agentEditorRenderers,
  _,
  isEnforceAssignedPlugins,
  renderBadgeLabel,
  assignedPlugins,
  setIsEnforceAssignedPlugins,
  setAssignedPlugins,
  assignedPluginList,
  allPlugins,
  renderPluginChoice,
  pluginChoices,
  isEnforceSpeechSettings,
  speechSettings,
  setIsEnforceSpeechSettings,
  isOrgAdmin,
  setSpeechSettings,
}) {
  return (
    <Column gap="1">
      <FormGroupCaption>
        <Trans id="T7n9gH" /* Tools & skills */ />
      </FormGroupCaption>
      {agentEditorRenderers({
        sectionCode: "assigned-tools",
        title: _({
          id: "mNl4Hf" /* Assigned tools */,
        }),
        indicator: () => {
          if (isEnforceAssignedPlugins)
            return renderBadgeLabel(
              Object.keys(assignedPlugins).filter((pluginID) => assignedPlugins[pluginID]).length ||
                0,
            );
        },
        children: (
          <>
            <LabeledToggleSwitch
              data-element-id="agents-editor-assign-plugins-checkbox"
              className="text-gray-200"
              label={_({
                id: "OW-aXt" /* Assign tools & skills for this AI agent */,
              })}
              description={_({
                id: "RmySwq" /* Users can't change the assigned tools, MCP connectors, skills, or plugins when using this... */,
              })}
              enabled={isEnforceAssignedPlugins}
              setEnabled={(enabled) => {
                setIsEnforceAssignedPlugins(enabled);
                if (!enabled) {
                  setAssignedPlugins({});
                }
              }}
            />
            {isEnforceAssignedPlugins ? (
              <AgentPluginChoices
                assignedPluginList={assignedPluginList}
                setAssignedPlugins={setAssignedPlugins}
                _={_}
                allPlugins={allPlugins}
                renderPluginChoice={renderPluginChoice}
                pluginChoices={pluginChoices}
              />
            ) : null}
          </>
        ),
      })}
      {agentEditorRenderers({
        sectionCode: "text-to-speech",
        title: _({
          id: "TTBVi5" /* Text-to-speech */,
        }),
        indicator: () => {
          if (isEnforceSpeechSettings)
            return renderBadgeLabel(getSpeechSourceLabel(speechSettings, _));
        },
        children: (
          <div>
            <LabeledToggleSwitch
              data-element-id="agents-editor-assign-speech-checkbox"
              className="text-gray-200"
              label={_({
                id: "-hGIlR" /* Assign text-to-speech settings for this AI agent */,
              })}
              enabled={isEnforceSpeechSettings}
              setEnabled={setIsEnforceSpeechSettings}
            />
            {isEnforceSpeechSettings ? (
              <CharacterSpeechSettings
                isOrgAdmin={isOrgAdmin}
                speechSettings={speechSettings}
                setSpeechSettings={setSpeechSettings}
                showDisabledOption={false}
              />
            ) : null}
          </div>
        ),
      })}
    </Column>
  );
}
