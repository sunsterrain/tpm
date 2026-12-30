import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function HiddenInput({
  className,
  ...props
}: Omit<ComponentProps<"input">, "ref"> & { ref?: any }) {
  return <input className={joinClassNames("hidden", className)} {...props} />;
}
