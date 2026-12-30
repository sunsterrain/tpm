import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ShareDoneHeading({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={joinClassNames("my-4 text-lg text-center font-bold", className)} {...props} />
  );
}
