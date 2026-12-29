import { NoneText } from "./ui/NoneText.tsx";
import { PluginIcon } from "../plugins/PluginIcon.tsx";

import type { Agent } from "../../shared/types";

/** The plugins the agent may use. */
export function AssignedPluginList({ character }: { character: Agent }) {
  return (
    <div className="flex flex-col pb-5 gap-5">
      {Object.values(character?.assignedPlugins || {})?.length ? (
        <ol className="space-y-2 list-decimal">
          {Object.values(character?.assignedPlugins || {})?.map((plugin, index) => (
            <li className="flex items-center whitespace-pre-line gap-2" key={index}>
              <span>{index + 1}.</span>
              <PluginIcon plugin={plugin} />
              <span>{plugin.title}</span>
            </li>
          ))}
        </ol>
      ) : (
        <NoneText as="div" />
      )}
    </div>
  );
}
