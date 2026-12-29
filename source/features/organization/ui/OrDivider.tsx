import { DividerLine } from "./DividerLine.tsx";

import type { ReactNode } from "react";

export function OrDivider({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center my-4 gap-4">
      <DividerLine />
      <span className="text-sm text-slate-400 dark:text-slate-500">{children}</span>
      <DividerLine />
    </div>
  );
}
