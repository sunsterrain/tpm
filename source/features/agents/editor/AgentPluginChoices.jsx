import { Text } from "../../../shared/ui/Text.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Box } from "../../../shared/ui/Box.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import {
  UnavailableCard,
  AssignedPluginCount,
  AgentsEditorUnavailablePluginRemoveButton,
  NoAgentPluginsRow,
} from "./AgentToolsAndSkillsElements.jsx";
import { Trans } from "@lingui/react";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { TextLink } from "../../../shared/ui/TextLink.jsx";

export function AgentPluginChoices({
  assignedPluginList,
  setAssignedPlugins,
  _,
  allPlugins,
  renderPluginChoice,
  pluginChoices,
}) {
  return (
    <Box space="5" ps="4">
      {assignedPluginList.length > 0 ? (
        <Stack space="2">
          <UnavailableCard>
            <Trans id="jqzUyM" /* Unavailable */ />
            <AssignedPluginCount>({assignedPluginList.length})</AssignedPluginCount>
          </UnavailableCard>
          <Stack space="2">
            {assignedPluginList.map((item) => (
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
                      <Text decoration="line-through">{item.title || item.id}</Text>{" "}
                      <AgentsEditorUnavailablePluginRemoveButton
                        data-element-id="agents-editor-unavailable-plugin-remove-button"
                        data-element-key={item.id}
                        type="button"
                        onClick={() => {
                          setAssignedPlugins((previous) => {
                            const result = {
                              ...previous,
                            };
                            delete result[item.id];
                            return result;
                          });
                        }}
                        {...tooltip(
                          _({
                            id: "jGH3eg" /* This item is no longer available. */,
                          }),
                        )}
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
          {renderPluginChoice({
            title: _({
              id: "7rAV9D" /* Provider tools */,
            }),
            plugins: pluginChoices.modelTools,
          })}
          {renderPluginChoice({
            title: _({
              id: "nA8kxD" /* MCP */,
            }),
            plugins: pluginChoices.mcp,
          })}
          {renderPluginChoice({
            title: _({
              id: "PCSkw2" /* Skills */,
            }),
            plugins: pluginChoices.skills,
          })}
          {renderPluginChoice({
            title: _({
              id: "ohUJJM" /* Plugins */,
            }),
            plugins: pluginChoices.plugins,
          })}
        </>
      ) : assignedPluginList.length === 0 ? (
        <NoAgentPluginsRow>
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
        </NoAgentPluginsRow>
      ) : null}
    </Box>
  );
}
