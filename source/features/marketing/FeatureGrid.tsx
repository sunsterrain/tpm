import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ReactNode } from "react";

export function FeatureGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`grid gap-3 w-full @[1000px]:grid-cols-3 grid-cols-1 mx-auto max-w-6xl ${joinClassNames("auto-rows-[23rem] @[600px]:grid-cols-2", className) ?? ""}`}
    >
      {children}
    </div>
  );
}
