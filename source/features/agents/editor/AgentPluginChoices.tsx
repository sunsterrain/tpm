import type { Plugin, Translate } from "../../../shared/types";
import { Text } from "../../../shared/ui/Text.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Box } from "../../../shared/ui/Box.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { PluginIcon } from "../../plugins/PluginIcon.tsx";
import { TextLink } from "../../../shared/ui/TextLink.tsx";

function UnavailableCard(props: StackProps) {
  return <Box caps textSize="xs" weight="semibold" tone="error" {...props} />;
}

function AssignedPluginCount(props: TextProps) {
  return <Text weight="medium" ms="1" className="normal-case tracking-normal" {...props} />;
}

function AgentsEditorUnavailablePluginRemoveButton(props: ButtonProps) {
  return <Button weight="semibold" scale="sm" tone="red" underlineOnHover {...props} />;
}

function NoAgentPluginsRow(props: StackProps) {
  return (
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
      {...props}
    />
  );
}

interface AgentPluginChoicesProps {
  assignedPluginList: Plugin[];
  setAssignedPlugins: (value: (previous: any) => any) => void;
  _: Translate;
  allPlugins: Plugin[];
  renderPluginChoice: (value: { title: string; plugins: any }) => any;
  pluginChoices: Record<string, any>;
}

export function AgentPluginChoices({
  assignedPluginList,
  setAssignedPlugins,
  _,
  allPlugins,
  renderPluginChoice,
  pluginChoices,
}: AgentPluginChoicesProps) {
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
