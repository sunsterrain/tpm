import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

type SkeletonBarProps = Omit<ComponentProps<"span">, "faint" | "half"> & {
  faint?: boolean;
  half?: boolean;
};

// One line of a loading placeholder. `faint` is for secondary lines, `half` for a short last line.
export function SkeletonBar({ faint, half, className, ...props }: SkeletonBarProps) {
  return (
    <span
      className={joinClassNames(
        `${half ? "w-1/2" : "w-full"} h-2.5 ${faint ? "bg-slate-900/5" : "bg-slate-900/10"} rounded-full animate-pulse transition-all duration-500`,
        className,
      )}
      {...props}
    />
  );
}
