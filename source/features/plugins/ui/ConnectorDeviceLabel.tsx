import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ConnectorDeviceLabel({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "text-xs text-gray-600 dark:text-gray-400 font-medium text-center",
        className,
      )}
      {...props}
    />
  );
}
