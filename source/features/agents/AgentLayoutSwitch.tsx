import type { ComponentProps } from "react";

import { LayoutSwitchButton } from "../../shared/ui/buttons/LayoutSwitchButton.tsx";

import { GridIcon } from "../../shared/icons/GridIcon.tsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.tsx";

const AGENT_LAYOUTS = [
  { id: "list", icon: ListLayoutIcon },
  { id: "grid", icon: GridIcon },
];

interface AgentLayoutSwitchProps {
  characterListLayout: string;
  setCharacterListLayout: (nextStateOrUpdater: string) => void;
}

/** Switches the agent library between a list and a grid. */
export function AgentLayoutSwitch({
  characterListLayout,
  setCharacterListLayout,
}: AgentLayoutSwitchProps) {
  return (
    <ViewModeSwitch>
      {AGENT_LAYOUTS.map((item) => (
        <LayoutSwitchButton
          className="px-2 py-1.5 rounded"
          data-element-id="agents-layout-button"
          data-element-key={item.id}
          onClick={() => setCharacterListLayout(item.id)}
          selected={characterListLayout === item.id}
          key={item.id}
        >
          <item.icon className="h-4 w-4 shrink-0" />
        </LayoutSwitchButton>
      ))}
    </ViewModeSwitch>
  );
}

function ViewModeSwitch(props: ComponentProps<"div">) {
  return (
    <div
      className="hover:bg-gray-100 dark:hover:bg-zinc-700 flex rounded w-fit group text-gray-500 transition-colors pointer-events-none opacity-0 sm:justify-center @[640px]:pointer-events-auto @[640px]:opacity-100"
      {...props}
    />
  );
}
