import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { AgentsCardPinButton } from "./StaticCategoryNavigationElements.jsx";

export function AgentPinToggle({ pinned, ...props }) {
  return (
    <AgentsCardPinButton
      className={joinClassNames(
        "disabled:select-none",
        pinned
          ? "text-blue-500 opacity-100"
          : "text-gray-400 hover:text-black dark:hover:text-white",
      )}
      {...props}
    />
  );
}
