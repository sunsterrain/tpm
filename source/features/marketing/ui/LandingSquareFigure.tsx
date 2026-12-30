import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function LandingSquareFigure({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("max-w-[450px] w-full mx-auto aspect-square shrink-0", className)}
      {...props}
    />
  );
}
