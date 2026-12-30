import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function BottomBannerImage({ className, ...props }: ComponentProps<"img">) {
  return (
    <img
      className={joinClassNames(
        "w-full overflow-hidden h-36 inset-x-0 absolute z-10 bottom-0",
        className,
      )}
      {...props}
    />
  );
}
