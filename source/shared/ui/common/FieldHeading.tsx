import { FormLabel } from "../FormLabel.tsx";

import type { ReactNode } from "react";

interface FieldHeadingProps {
  "data-element-id"?: string;
  htmlFor?: string;
  label: ReactNode;
  hint: ReactNode;
}

export function FieldHeading({
  "data-element-id": elementId,
  htmlFor,
  label,
  hint,
}: FieldHeadingProps) {
  return (
    <div>
      <FormLabel data-element-id={elementId} htmlFor={htmlFor}>
        {label}
      </FormLabel>
      <div className="mt-1 text-slate-600 dark:text-slate-400 text-sm">{hint}</div>
    </div>
  );
}
