import { LayoutSwitchButton } from "../../shared/ui/buttons/LayoutSwitchButton.tsx";
import type { ComponentProps } from "react";

export function AgentLayoutButton(props: ComponentProps<typeof LayoutSwitchButton>) {
  return <LayoutSwitchButton padding="listRow" rounded="sm" {...props} />;
}
