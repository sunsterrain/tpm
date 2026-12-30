import { CloudFilledIcon } from "../../../shared/icons/CloudFilledIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SyncedCloudIcon({ className, ...props }: ComponentProps<typeof CloudFilledIcon>) {
  return (
    <CloudFilledIcon className={joinClassNames("h-4 w-4 text-blue-500", className)} {...props} />
  );
}
