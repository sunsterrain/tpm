import { ActionButton } from "../../../shared/ui/ActionButton.tsx";
import type { ComponentProps } from "react";

export function SettingsSmallButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton
      className="transition-colors disabled:cursor-default mt-3"
      padding="mini"
      {...props}
    />
  );
}
