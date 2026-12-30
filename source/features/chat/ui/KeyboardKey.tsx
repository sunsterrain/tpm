import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function KeyboardKey({ className, ...props }: ComponentProps<"kbd">) {
  return (
    <kbd
      className={joinClassNames("text-white rounded-md bg-gray-700 py-0.5 px-2", className)}
      {...props}
    />
  );
}
