import type { ReactNode } from "react";

export function ModelFieldLabel({ children }: { children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2 antialiased leading-5">
      {children}
    </label>
  );
}
