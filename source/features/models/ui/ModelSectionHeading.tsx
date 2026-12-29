import type { ReactNode } from "react";

export function ModelSectionHeading({ children }: { children: ReactNode }) {
  return (
    <h4 className="text-slate-900 dark:text-white text-sm font-semibold antialiased">{children}</h4>
  );
}
