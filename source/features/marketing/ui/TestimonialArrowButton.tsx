import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

const END_CLASS = "px-2 opacity-50";
const ACTIVE_CLASS = "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75";

/** Previous/next arrow; small and faded when there is nothing further (`atEnd`). */
export function TestimonialArrowButton({
  atEnd,
  ...props
}: Omit<ButtonProps, "atEnd"> & { atEnd: boolean }) {
  return (
    <Button
      rounded="full"
      transition="all"
      border
      padding="y2"
      line="slateLight"
      className={atEnd ? END_CLASS : ACTIVE_CLASS}
      {...props}
    />
  );
}
