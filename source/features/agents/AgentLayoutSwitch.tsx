import { AgentLayoutButton } from "./AgentLayoutSwitchElements.tsx";
import { GridIcon } from "../../shared/icons/GridIcon.tsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.tsx";

import { ViewModeSwitch } from "./StaticCategoryNavigationElements.tsx";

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
        <AgentLayoutButton
          data-element-id="agents-layout-button"
          data-element-key={item.id}
          onClick={() => setCharacterListLayout(item.id)}
          selected={characterListLayout === item.id}
          key={item.id}
        >
          <item.icon className="h-4 w-4 shrink-0" />
        </AgentLayoutButton>
      ))}
    </ViewModeSwitch>
  );
}
