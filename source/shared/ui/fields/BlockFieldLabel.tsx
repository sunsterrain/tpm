import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function BlockFieldLabel(props: ComponentProps<"label">) {
  return (
    <label
      {...props}
      className={joinClassNames("block text-sm font-medium leading-6", props.className)}
    />
  );
}
