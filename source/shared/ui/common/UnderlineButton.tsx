import type { ComponentProps } from "react";
import { joinClassNames } from "../../utils/joinClassNames.ts";

export function UnderlineButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button className={joinClassNames("text-blue-500 hover:underline", className)} {...props} />
  );
}
