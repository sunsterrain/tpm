import type { ReactNode } from "react";

import type { Plugin } from "../../../shared/types";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { PluginIcon } from "../../plugins/PluginIcon.tsx";

interface AgentPluginGroupProps {
  title: ReactNode;
  plugins?: Plugin[];
  assignedPlugins: Record<string, any>;
  setAssignedPlugins: (value: (previous: any) => any) => void;
}

/** A titled group of plugins with a switch to assign each one to the agent. */
export function AgentPluginGroup({
  title,
  plugins,
  assignedPlugins,
  setAssignedPlugins,
}: AgentPluginGroupProps) {
  if (!plugins?.length) return null;
  const isAssigned = (plugin: Plugin) => {
    const assignedPlugin = assignedPlugins[plugin.id];
    return !!assignedPlugin && (!assignedPlugin.uuid || assignedPlugin.uuid === plugin.uuid);
  };
  const setAssigned = ({ id, uuid, title, emoji, iconURL }: Plugin, assigned: boolean) =>
    setAssignedPlugins((previous) => {
      if (assigned) return { ...previous, [id]: { uuid, id, title, emoji, iconURL } };
      const { [id]: _removed, ...rest } = previous;
      return rest;
    });
  return (
    <div className="space-y-2">
      <div className="text-gray-500 dark:text-gray-400 uppercase tracking-wide text-xs font-semibold">
        {title}
        <span className="ms-1 font-medium normal-case tracking-normal text-gray-400 dark:text-gray-500">
          ({plugins.length})
        </span>
      </div>
      <div className="space-y-2">
        {plugins.map((plugin) => (
          <LabeledToggleSwitch
            data-element-id="agents-editor-plugin-checkbox"
            data-element-key={plugin.uuid || plugin.id}
            key={plugin.uuid || plugin.id}
            label={
              <span>
                <PluginIcon plugin={plugin} /> {plugin.title}
              </span>
            }
            enabled={isAssigned(plugin)}
            setEnabled={(enabled) => setAssigned(plugin, enabled === true)}
            locked={plugin.disabled === true}
          />
        ))}
      </div>
    </div>
  );
}
