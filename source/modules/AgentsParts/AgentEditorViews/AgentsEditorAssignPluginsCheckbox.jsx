import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import "../../Agents.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
import { SettingsCharacterSpeechSourceSelect } from "../SettingsCharacterSpeechSourceSelect.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
export function AgentsEditorAssignPluginsCheckbox({
  agentEditorRenderers,
  D10,
  enabled3: enabled,
  renderSpan,
  agentEditorState,
  setEnabled3: setEnabled,
  setState,
  agentEditorStateValue,
  allPlugins,
  component,
  agentEditorStateValue2,
  enabled4,
  speechSettings,
  setEnabled4,
  isOrgAdmin,
  setSpeechSettings,
}) {
  return (
    <Column gap="1">
      <Paragraph
        px="2"
        scale="sm"
        className="cursor-default"
        tone="captionGray"
        weight="semibold"
      >
        <Trans id="T7n9gH" /* Tools & skills */ />
      </Paragraph>
      {agentEditorRenderers({
        sectionCode: "assigned-tools",
        title: D10({
          id: "mNl4Hf" /* Assigned tools */,
        }),
        indicator: () => {
          if (enabled)
            return renderSpan(
              Object.keys(agentEditorState).filter(
                (agentEditorStateKey) => agentEditorState[agentEditorStateKey],
              ).length || 0,
            );
        },
        children: (
          <>
            <LabeledToggleSwitch
              data-element-id="agents-editor-assign-plugins-checkbox"
              className="text-gray-200"
              label={D10({
                id: "OW-aXt" /* Assign tools & skills for this AI agent */,
              })}
              description={D10({
                id: "RmySwq" /* Users can't change the assigned tools, MCP connectors, skills, or plugins when using this... */,
              })}
              enabled={enabled}
              setEnabled={(enabled) => {
                setEnabled(enabled);
                if (!enabled) {
                  setState({});
                }
              }}
            />
            {enabled ? (
              <div className="space-y-5 ps-4">
                {agentEditorStateValue.length > 0 ? (
                  <Stack space="2">
                    <div className="text-xs font-semibold uppercase tracking-wide text-red-500">
                      <Trans id="jqzUyM" /* Unavailable */ />
                      <span className="ms-1 font-medium normal-case tracking-normal">
                        ({agentEditorStateValue.length})
                      </span>
                    </div>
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
                                <button
                                  data-element-id="agents-editor-unavailable-plugin-remove-button"
                                  data-element-key={item.id}
                                  type="button"
                                  onClick={() => {
                                    setState((value) => {
                                      const result = {
                                        ...value,
                                      };
                                      delete result[item.id];
                                      return result;
                                    });
                                  }}
                                  className="text-sm font-semibold text-red-600 hover:underline"
                                  data-tooltip-id="global"
                                  data-tooltip-content={D10({
                                    id: "jGH3eg" /* This item is no longer available. */,
                                  })}
                                >
                                  <Trans id="t_YqKh" /* Remove */ />
                                </button>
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
                      title: D10({
                        id: "7rAV9D" /* Provider tools */,
                      }),
                      plugins: agentEditorStateValue2.modelTools,
                    })}
                    {component({
                      title: D10({
                        id: "nA8kxD" /* MCP */,
                      }),
                      plugins: agentEditorStateValue2.mcp,
                    })}
                    {component({
                      title: D10({
                        id: "PCSkw2" /* Skills */,
                      }),
                      plugins: agentEditorStateValue2.skills,
                    })}
                    {component({
                      title: D10({
                        id: "ohUJJM" /* Plugins */,
                      }),
                      plugins: agentEditorStateValue2.plugins,
                    })}
                  </>
                ) : agentEditorStateValue.length === 0 ? (
                  <WrappingRow
                    textSize="sm"
                    align="center"
                    justify="center"
                    gap="1.5"
                    mx="auto"
                    textAlign="center"
                    bordered
                    className="border-dashed dark:border-zinc-700"
                    padding="3"
                    rounded="md"
                    extraClassName="text-gray-500"
                  >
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
                  </WrappingRow>
                ) : null}
              </div>
            ) : null}
          </>
        ),
      })}
      {agentEditorRenderers({
        sectionCode: "text-to-speech",
        title: D10({
          id: "TTBVi5" /* Text-to-speech */,
        }),
        indicator: () => {
          if (enabled4)
            return renderSpan(
              speechSettings?.speechSource === "openai-text-to-speech"
                ? D10({
                    id: "GAv_8X" /* OpenAI TTS */,
                  })
                : speechSettings?.speechSource === "elevenlabs"
                  ? D10({
                      id: "o2is_9" /* ElevenLabs TTS */,
                    })
                  : speechSettings?.speechSource === "browser"
                    ? D10({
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
              label={D10({
                id: "-hGIlR" /* Assign text-to-speech settings for this AI agent */,
              })}
              enabled={enabled4}
              setEnabled={setEnabled4}
            />
            {enabled4 ? (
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
