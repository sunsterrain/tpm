import { ArrowRightIcon } from "../../../shared/icons/ArrowRightIcon.tsx";
import type { ComponentProps } from "react";

export function BackArrowIcon(props: ComponentProps<typeof ArrowRightIcon>) {
  return <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180" {...props} />;
}
