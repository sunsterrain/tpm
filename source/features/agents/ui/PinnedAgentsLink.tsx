import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";

export function PinnedAgentsLink(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkHover"
      className="font-semibold transition-colors text-sm text-center md:text-base leading-normal font-inter"
      {...props}
    />
  );
}
