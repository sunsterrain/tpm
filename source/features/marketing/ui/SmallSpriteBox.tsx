import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SmallSpriteBox({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={joinClassNames("w-[20px] aspect-square rounded-md overflow-hidden", className)}
      {...props}
    />
  );
}
