import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SafetySettingLink({ className, ...props }: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkAuto"
      className={joinClassNames("font-semibold text-xs align-middle", className)}
      {...props}
    />
  );
}
