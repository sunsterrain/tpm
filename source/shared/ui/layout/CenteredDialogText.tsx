import type { ComponentProps } from "react";

export function CenteredDialogText(props: ComponentProps<"div">) {
  return <div className="max-w-xl mx-auto text-center text-sm" {...props} />;
}
