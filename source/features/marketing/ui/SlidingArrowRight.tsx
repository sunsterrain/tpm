import { ArrowRightIcon } from "../../../shared/icons/ArrowRightIcon.tsx";
import type { ComponentProps } from "react";

export function SlidingArrowRight(props: ComponentProps<typeof ArrowRightIcon>) {
  return (
    <ArrowRightIcon
      className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0"
      {...props}
    />
  );
}
