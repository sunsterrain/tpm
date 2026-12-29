import { joinClassNames } from "../../utils/joinClassNames.ts";
import { LinkButton } from "../LinkButton.tsx";
import type { ComponentProps } from "react";

export function StoreFilterLink(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      variant="linkAuto"
      {...props}
      className={joinClassNames(
        "font-semibold flex items-center justify-center gap-2",
        props.className,
      )}
    />
  );
}
