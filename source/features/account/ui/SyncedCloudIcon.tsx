import { CloudFilledIcon } from "../../../shared/icons/CloudFilledIcon.tsx";
import type { ComponentProps } from "react";

export function SyncedCloudIcon(props: ComponentProps<typeof CloudFilledIcon>) {
  return <CloudFilledIcon className="h-4 w-4 text-blue-500" {...props} />;
}
