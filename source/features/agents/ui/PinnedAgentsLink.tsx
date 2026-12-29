import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";

export function PinnedAgentsLink(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkHover"
      weight="semibold"
      transition="colors"
      scale="sm"
      align="center"
      className="md:text-base leading-normal font-inter"
      {...props}
    />
  );
}
