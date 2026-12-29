import { ActionButton } from "../../../shared/ui/ActionButton.tsx";
import type { ComponentProps } from "react";

export function SettingsSmallButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton transition="colors" padding="mini" disabledCursor className="mt-3" {...props} />
  );
}
