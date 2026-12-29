import { joinClassNames } from "../utils/joinClassNames.ts";
import { ChevronRightIcon } from "../icons/ChevronRightIcon.tsx";
import type { ComponentProps } from "react";

type DisclosureChevronProps = Omit<
  ComponentProps<typeof ChevronRightIcon>,
  "expanded" | "invisible"
> & {
  expanded: boolean;
  invisible?: boolean;
};

/** Right-pointing chevron that turns down when its section is `expanded`. */
export function DisclosureChevron({ expanded, invisible, ...props }: DisclosureChevronProps) {
  const turn = expanded ? "rotate-90 rtl:-rotate-90" : "";
  return (
    <ChevronRightIcon
      {...props}
      className={joinClassNames(
        "transition-transform",
        invisible ? `invisible ${turn}` : turn,
        props.className,
      )}
    />
  );
}
