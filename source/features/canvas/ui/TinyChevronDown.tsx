import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import type { ComponentProps } from "react";

export function TinyChevronDown(props: ComponentProps<typeof ChevronDownIcon>) {
  return <ChevronDownIcon className="h-3 w-3 text-gray-500" {...props} />;
}
