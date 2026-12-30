import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function PinnedAgentsLink({ className, ...props }: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkHover"
      className={joinClassNames(
        "font-semibold transition-colors text-sm text-center md:text-base leading-normal font-inter",
        className,
      )}
      {...props}
    />
  );
}
