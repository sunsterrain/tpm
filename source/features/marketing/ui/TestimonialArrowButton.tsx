import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

const END_CLASS = "px-2 opacity-50";
const ACTIVE_CLASS = "hover:bg-slate-900/5 active:bg-slate-900/10 px-7 hover:opacity-75";

/** Previous/next arrow; small and faded when there is nothing further (`atEnd`). */
export function TestimonialArrowButton({
  atEnd,
  className,
  ...props
}: Omit<ButtonProps, "atEnd"> & { atEnd: boolean }) {
  return (
    <Button
      className={joinClassNames(
        "rounded-full transition-all border py-2 border-slate-200",
        atEnd ? END_CLASS : ACTIVE_CLASS,
        className,
      )}
      {...props}
    />
  );
}
