import { InfoCircleIcon } from "../../../shared/icons/InfoCircleIcon.tsx";
import type { ComponentProps } from "react";

export function HoverInfoIcon(props: ComponentProps<typeof InfoCircleIcon>) {
  return (
    <InfoCircleIcon
      className="hidden sm:block w-[18px] h-[18px] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-100"
      {...props}
    />
  );
}
