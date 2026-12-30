import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function BlueSummary({ className, ...props }: ComponentProps<"summary">) {
  return (
    <summary
      className={joinClassNames("cursor-pointer text-sm text-blue-500 hover:underline", className)}
      {...props}
    />
  );
}
