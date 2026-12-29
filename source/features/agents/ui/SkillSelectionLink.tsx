import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";

export function SkillSelectionLink(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkSoft"
      {...props}
      className={joinClassNames("font-medium text-xs disabled:opacity-50", props.className)}
    />
  );
}
