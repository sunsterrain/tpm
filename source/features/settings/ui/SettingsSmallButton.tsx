import { ActionButton } from "../../../shared/ui/ActionButton.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SettingsSmallButton({ className, ...props }: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton
      className={joinClassNames("transition-colors disabled:cursor-default mt-3", className)}
      padding="mini"
      {...props}
    />
  );
}
