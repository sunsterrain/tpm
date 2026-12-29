import { joinClassNames } from "../../utils/joinClassNames.ts";
import { ActionButton } from "../ActionButton.tsx";
import type { ComponentProps } from "react";

export function MiniActionButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton
      scale="xs"
      padding="mini"
      {...props}
      className={joinClassNames("gap-2 transition-colors cursor-default", props.className)}
    />
  );
}
