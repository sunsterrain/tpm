import type { ComponentProps } from "react";

export function TwoColumnSetting(props: ComponentProps<"div">) {
  return <div className="grid grid-cols-2 gap-2 items-center justify-start" {...props} />;
}
