import type { ReactNode } from "react";

export function LabeledText({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div>
      <label className="text-base font-semibold">{label}</label>
      <div className="whitespace-pre-line">{children}</div>
    </div>
  );
}
