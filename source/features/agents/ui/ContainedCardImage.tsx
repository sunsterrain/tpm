import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ContainedCardImage({ className, ...props }: ComponentProps<"img">) {
  return (
    <img
      className={joinClassNames("w-full object-contain @[380px]:order-2", className)}
      {...props}
    />
  );
}
