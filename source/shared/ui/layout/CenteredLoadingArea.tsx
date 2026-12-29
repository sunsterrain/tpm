import type { ComponentProps } from "react";

export function CenteredLoadingArea(props: ComponentProps<"div">) {
  return <div className="pt-8 pb-8 flex items-center justify-center" {...props} />;
}
