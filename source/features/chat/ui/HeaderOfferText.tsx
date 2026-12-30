import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function HeaderOfferText({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames(
        "flex flex-col relative leading-none text-start justify-center items-start",
        className,
      )}
      {...props}
    />
  );
}
