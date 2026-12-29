import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";

export function SkillSelectionLink(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkSoft"
      weight="medium"
      scale="xs"
      className="disabled:opacity-50"
      {...props}
    />
  );
}
