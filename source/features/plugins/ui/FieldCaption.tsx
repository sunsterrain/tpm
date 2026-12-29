import { FormLabel } from "../../../shared/ui/FormLabel.tsx";

import type { ReactNode } from "react";

export function FieldCaption({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <span className="block">
      <FormLabel as="span">{label}</FormLabel>
      <span className="block mt-1 text-sm text-slate-600 dark:text-slate-400">{children}</span>
    </span>
  );
}
