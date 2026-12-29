import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import type { ComponentProps } from "react";

export function GreenCheckIcon(props: ComponentProps<typeof CheckIcon>) {
  return <CheckIcon className="w-4 h-4 text-green-500" {...props} />;
}
