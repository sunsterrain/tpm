import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function TextButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      className={joinClassNames(
        "hover:underline font-semibold text-sm disabled:pointer-events-none disabled:text-gray-400",
        className,
      )}
      {...props}
    />
  );
}
