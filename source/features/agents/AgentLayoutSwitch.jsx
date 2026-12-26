import { GridIcon } from "../../shared/icons/GridIcon.jsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.jsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.js";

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
        <button
          data-element-id="agents-layout-button"
          data-element-key={item.id}
          onClick={() => setCharacterListLayout(item.id)}
          className={joinClassNames(
            characterListLayout === item.id
              ? "bg-gray-200 text-gray-800 group-hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:group-hover:bg-zinc-600 dark:text-gray-300"
              : "",
            "px-2 py-1.5 rounded h-full",
          )}
          key={item.id}
        >
          <item.icon className="h-4 w-4 shrink-0" />
        </button>
      ))}
    </ViewModeSwitch>
  );
}
