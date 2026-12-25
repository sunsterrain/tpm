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
import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function AgentsEditorAssignPluginsCheckbox({
  agentEditorRenderers,
  _,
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
        cursor="default"
        tone="captionGray"
        weight="semibold"
      >
        <Trans id="T7n9gH" /* Tools & skills */ />
      </Paragraph>
      {agentEditorRenderers({
        sectionCode: "assigned-tools",
        title: _({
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
              label={_({
                id: "OW-aXt" /* Assign tools & skills for this AI agent */,
              })}
              description={_({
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
              <Box space="5" ps="4">
                {agentEditorStateValue.length > 0 ? (
                  <Stack space="2">
                    <Box caps textSize="xs" weight="semibold" tone="error">
                      <Trans id="jqzUyM" /* Unavailable */ />
                      <Text
                        weight="medium"
                        ms="1"
                        className="normal-case tracking-normal"
                      >
                        ({agentEditorStateValue.length})
                      </Text>
                    </Box>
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
                                <Button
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
                                  weight="semibold"
                                  scale="sm"
                                  tone="red"
                                  underlineOnHover
                                  data-tooltip-id="global"
                                  data-tooltip-content={_({
                                    id: "jGH3eg" /* This item is no longer available. */,
                                  })}
                                >
                                  <Trans id="t_YqKh" /* Remove */ />
                                </Button>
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
                      plugins: agentEditorStateValue2.modelTools,
                    })}
                    {component({
                      title: _({
                        id: "nA8kxD" /* MCP */,
                      }),
                      plugins: agentEditorStateValue2.mcp,
                    })}
                    {component({
                      title: _({
                        id: "PCSkw2" /* Skills */,
                      }),
                      plugins: agentEditorStateValue2.skills,
                    })}
                    {component({
                      title: _({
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
                    dashed
                    className="dark:border-zinc-700"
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
          if (enabled4)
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
