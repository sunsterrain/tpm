import type { ReactNode } from "react";

interface NameFieldLabelProps {
  "data-element-id": string;
  label: ReactNode;
  children: ReactNode;
}

export function NameFieldLabel({
  "data-element-id": elementId,
  label,
  children,
}: NameFieldLabelProps) {
  return (
    <label
      data-element-id={elementId}
      htmlFor="name"
      className="dark:text-white text-slate-900 text-base font-semibold flex items-center justify-start gap-2 leading-normal"
    >
      <span>{label}</span>
      {children}
    </label>
  );
}
