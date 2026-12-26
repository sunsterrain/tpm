import { AgentLayoutButton } from "./AgentLayoutSwitchElements.jsx";
import { GridIcon } from "../../shared/icons/GridIcon.jsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.jsx";

import { ViewModeSwitch } from "./StaticCategoryNavigationElements.jsx";

const AGENT_LAYOUTS = [
  { id: "list", icon: ListLayoutIcon },
  { id: "grid", icon: GridIcon },
];

/** Switches the agent library between a list and a grid. */
export function AgentLayoutSwitch({ characterListLayout, setCharacterListLayout }) {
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
