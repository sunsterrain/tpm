import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import type { ComponentProps } from "react";

export function SmallCheckIcon(props: ComponentProps<typeof CheckIcon>) {
  return <CheckIcon className="w-4 h-4 shrink-0" {...props} />;
}
