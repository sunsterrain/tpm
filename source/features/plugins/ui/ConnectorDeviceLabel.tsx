import type { ComponentProps } from "react";

export function ConnectorDeviceLabel(props: ComponentProps<"span">) {
  return (
    <span className="text-xs text-gray-600 dark:text-gray-400 font-medium text-center" {...props} />
  );
}
