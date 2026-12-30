import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function EditorGroupCaption({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={joinClassNames("px-2 text-sm font-semibold text-slate-500", className)}
      {...props}
    />
  );
}
