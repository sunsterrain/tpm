import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function LandingFrostedBackdrop({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames(
        "w-full absolute h-full bg-white/20 inset-0 -z-0 aspect-[1420/1080]",
        className,
      )}
      {...props}
    />
  );
}
