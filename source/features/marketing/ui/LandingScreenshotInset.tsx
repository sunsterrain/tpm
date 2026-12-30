import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function LandingScreenshotInset({ className, ...props }: ComponentProps<"div">) {
  return <div className={joinClassNames("relative w-full h-full p-2", className)} {...props} />;
}
