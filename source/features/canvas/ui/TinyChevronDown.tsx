import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TinyChevronDown({ className, ...props }: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon className={joinClassNames("h-3 w-3 text-gray-500", className)} {...props} />
  );
}
