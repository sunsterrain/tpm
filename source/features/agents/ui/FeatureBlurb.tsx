import type { ReactNode } from "react";

export function FeatureBlurb({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mt-3 font-semibold @[380px]:mt-0 @[600px]:mt-3">{title}</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{children}</p>
    </div>
  );
}
