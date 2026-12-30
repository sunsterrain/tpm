import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function DemoIconTile({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={joinClassNames("h-5 w-5 block bg-slate-900/10 p-0.5 rounded-md", className)}
      {...props}
    />
  );
}
