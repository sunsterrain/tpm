import { ArrowRightIcon } from "../../icons/ArrowRightIcon.tsx";
import type { ComponentProps } from "react";

export function SmallArrowRight(props: ComponentProps<typeof ArrowRightIcon>) {
  return <ArrowRightIcon className="h-4 w-4 shrink-0" {...props} />;
}
