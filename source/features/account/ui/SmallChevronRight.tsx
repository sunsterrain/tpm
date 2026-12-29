import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";
import type { ComponentProps } from "react";

export function SmallChevronRight(props: ComponentProps<typeof ChevronRightIcon>) {
  return <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" {...props} />;
}
