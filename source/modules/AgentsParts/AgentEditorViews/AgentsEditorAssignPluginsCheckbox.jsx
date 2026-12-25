import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import "../../Agents.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
import { SettingsCharacterSpeechSourceSelect } from "../SettingsCharacterSpeechSourceSelect.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";

import { TextLink } from "../../components/ui/TextLink.jsx";
import { Box } from "../../components/ui/Box.jsx";

import { FormGroupCaption } from "../../components/text/FormGroupCaption.jsx";
import {
  AgentsEditorUnavailablePluginRemoveButton,
  AssignedPluginCount,
  UnavailableCard,
  YouHaventInstalledAnyPluginsRow,
} from "./AgentsEditorAssignPluginsCheckboxElements.jsx";
export function AgentsEditorAssignPluginsCheckbox({
  agentEditorRenderers,
  _,
  isEnforceAssignedPlugins,
  renderSpan,
  assignedPlugins,
  setIsEnforceAssignedPlugins,
  setState,
  agentEditorStateValue,
  allPlugins,
  component,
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
            return renderSpan(
              Object.keys(assignedPlugins).filter(
                (agentEditorStateKey) => assignedPlugins[agentEditorStateKey],
              ).length || 0,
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
                  setState({});
                }
              }}
            />
            {isEnforceAssignedPlugins ? (
              <Box space="5" ps="4">
                {agentEditorStateValue.length > 0 ? (
                  <Stack space="2">
                    <UnavailableCard>
                      <Trans id="jqzUyM" /* Unavailable */ />
                      <AssignedPluginCount>
                        ({agentEditorStateValue.length})
                      </AssignedPluginCount>
                    </UnavailableCard>
                    <Stack space="2">
                      {agentEditorStateValue.map((item) => (
                        <SplitRow gap="2" key={item.id}>
                          <LabeledToggleSwitch
                            data-element-id="agents-editor-unavailable-plugin-checkbox"
                            data-element-key={item.id}
                            label={
                              <span>
                                <PluginIcon
                                  plugin={{
                                    id: item.id,
                                    uuid: item.uuid,
                                    title: item.title,
                                    emoji: item.emoji,
                                    iconURL: item.iconURL,
                                  }}
                                />{" "}
                                <span className="line-through">
                                  {item.title || item.id}
                                </span>{" "}
                                <AgentsEditorUnavailablePluginRemoveButton
                                  data-element-id="agents-editor-unavailable-plugin-remove-button"
                                  data-element-key={item.id}
                                  type="button"
                                  onClick={() => {
                                    setState((previous) => {
                                      const result = {
                                        ...previous,
                                      };
                                      delete result[item.id];
                                      return result;
                                    });
                                  }}
                                  data-tooltip-id="global"
                                  data-tooltip-content={_({
                                    id: "jGH3eg" /* This item is no longer available. */,
                                  })}
                                >
                                  <Trans id="t_YqKh" /* Remove */ />
                                </AgentsEditorUnavailablePluginRemoveButton>
                              </span>
                            }
                            enabled={true}
                            setEnabled={() => {}}
                            locked={true}
                          />
                        </SplitRow>
                      ))}
                    </Stack>
                  </Stack>
                ) : null}
                {allPlugins?.length > 0 ? (
                  <>
                    {component({
                      title: _({
                        id: "7rAV9D" /* Provider tools */,
                      }),
                      plugins: pluginChoices.modelTools,
                    })}
                    {component({
                      title: _({
                        id: "nA8kxD" /* MCP */,
                      }),
                      plugins: pluginChoices.mcp,
                    })}
                    {component({
                      title: _({
                        id: "PCSkw2" /* Skills */,
                      }),
                      plugins: pluginChoices.skills,
                    })}
                    {component({
                      title: _({
                        id: "ohUJJM" /* Plugins */,
                      }),
                      plugins: pluginChoices.plugins,
                    })}
                  </>
                ) : agentEditorStateValue.length === 0 ? (
                  <YouHaventInstalledAnyPluginsRow>
                    <Trans
                      id="wWk1sO" /* You haven't installed any plugins, skills, MCP connectors, or enabled any provider tools y... */
                    />
                    <TextLink
                      data-element-id="agents-editor-add-tools-link"
                      target="_blank"
                      href="/admin/plugins"
                      variant="linkPlain"
                      className="flex"
                    >
                      <Trans id="u6B27V" /* Add tools → */ />
                    </TextLink>
                  </YouHaventInstalledAnyPluginsRow>
                ) : null}
              </Box>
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
            return renderSpan(
              speechSettings?.speechSource === "openai-text-to-speech"
                ? _({
                    id: "GAv_8X" /* OpenAI TTS */,
                  })
                : speechSettings?.speechSource === "elevenlabs"
                  ? _({
                      id: "o2is_9" /* ElevenLabs TTS */,
                    })
                  : speechSettings?.speechSource === "browser"
                    ? _({
                        id: "NKHjNY" /* Browser TTS */,
                      })
                    : null,
            );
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
              <SettingsCharacterSpeechSourceSelect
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
