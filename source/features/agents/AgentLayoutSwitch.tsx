import type { ComponentProps } from "react";

import { LayoutButtons } from "../../shared/ui/buttons/LayoutButtons.tsx";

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
      <LayoutButtons
        elementID="agents-layout-button"
        className="px-2 py-1.5 rounded"
        layout={characterListLayout}
        onChangeLayout={setCharacterListLayout}
      />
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
