import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { AgentsCardPinButton } from "./StaticCategoryNavigationElements.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function AgentPinToggle({
  pinned,
  ...props
}: Omit<ButtonProps, "pinned"> & { pinned: boolean }) {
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
