import type { ComponentProps } from "react";
import type { Plugin, Translate } from "../../../shared/types";

import { tooltip } from "../../../shared/ui/tooltip.ts";

import { Button } from "../../../shared/ui/Button.tsx";

import { Trans } from "@lingui/react";

import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { PluginIcon } from "../../plugins/PluginIcon.tsx";
import { AgentPluginGroup } from "./AgentPluginGroup.tsx";

function NoAgentPluginsRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-wrap text-sm items-center justify-center gap-1.5 mx-auto text-center border border-dashed dark:border-zinc-700 p-3 rounded-md text-gray-500"
      {...props}
    />
  );
}

interface AgentPluginChoicesProps {
  assignedPluginList: Plugin[];
  assignedPlugins: Record<string, any>;
  setAssignedPlugins: (value: (previous: any) => any) => void;
  translate: Translate;
  allPlugins: Plugin[];
  pluginChoices: Record<string, any>;
}

export function AgentPluginChoices({
  assignedPluginList,
  assignedPlugins,
  setAssignedPlugins,
  translate,
  allPlugins,
  pluginChoices,
}: AgentPluginChoicesProps) {
  return (
    <div className="space-y-5 ps-4">
      {assignedPluginList.length > 0 ? (
        <div className="space-y-2">
          <div className="uppercase tracking-wide text-xs font-semibold text-red-500">
            <Trans id="Unavailable" />
            <span className="font-medium ms-1 normal-case tracking-normal">
              ({assignedPluginList.length})
            </span>
          </div>
          <div className="space-y-2">
            {assignedPluginList.map((item) => (
              <div className="flex justify-between items-center gap-2" key={item.id}>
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
                      <span className="line-through">{item.title || item.id}</span>{" "}
                      <Button
                        className="font-semibold text-sm text-red-600 hover:underline"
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
                        {...tooltip(translate("This item is no longer available."))}
                      >
                        <Trans id="Remove" />
                      </Button>
                    </span>
                  }
                  enabled={true}
                  setEnabled={() => {}}
                  locked={true}
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {allPlugins?.length > 0 ? (
        <>
          <AgentPluginGroup
            title={translate("Provider tools")}
            plugins={pluginChoices.modelTools}
            assignedPlugins={assignedPlugins}
            setAssignedPlugins={setAssignedPlugins}
          />
          <AgentPluginGroup
            title={translate("MCP")}
            plugins={pluginChoices.mcp}
            assignedPlugins={assignedPlugins}
            setAssignedPlugins={setAssignedPlugins}
          />
          <AgentPluginGroup
            title={translate("Skills")}
            plugins={pluginChoices.skills}
            assignedPlugins={assignedPlugins}
            setAssignedPlugins={setAssignedPlugins}
          />
          <AgentPluginGroup
            title={translate("Plugins")}
            plugins={pluginChoices.plugins}
            assignedPlugins={assignedPlugins}
            setAssignedPlugins={setAssignedPlugins}
          />
        </>
      ) : assignedPluginList.length === 0 ? (
        <NoAgentPluginsRow>
          <Trans id="You haven't installed any plugins, skills, MCP connectors, or enabled any provider tools yet." />
          <a
            data-element-id="agents-editor-add-tools-link"
            target="_blank"
            href="/admin/plugins"
            className="hover:underline text-blue-600 flex"
          >
            <Trans id="Add tools →" />
          </a>
        </NoAgentPluginsRow>
      ) : null}
    </div>
  );
}
