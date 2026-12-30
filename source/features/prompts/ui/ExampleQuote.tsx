import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ExampleQuote({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames("mt-2 ps-3 border-s-2 flex flex-col italic", className)}
      {...props}
    />
  );
}
