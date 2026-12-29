import type { ComponentProps } from "react";

export function MobileOnlyText(props: ComponentProps<"span">) {
  return <span className="sm:hidden" {...props} />;
}
