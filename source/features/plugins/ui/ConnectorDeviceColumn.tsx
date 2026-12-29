import type { ComponentProps } from "react";

export function ConnectorDeviceColumn(props: ComponentProps<"div">) {
  return <div className="flex flex-col items-center gap-2 flex-1 max-w-[120px]" {...props} />;
}
