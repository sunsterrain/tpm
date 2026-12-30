import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function BulletList({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={joinClassNames("ps-4 list-disc space-y-2", className)} {...props} />;
}
