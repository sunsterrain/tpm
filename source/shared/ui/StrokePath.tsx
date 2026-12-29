import type { ComponentProps } from "react";

// A stroked outline path: no fill, current colour, round caps and joins, 1.5 wide. Props given at the call win.
export function StrokePath(props: ComponentProps<"path">) {
  return (
    <path
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      {...props}
    />
  );
}
