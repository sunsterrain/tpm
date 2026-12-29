import type { ReactNode } from "react";

export function TitledParagraph({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="mt-4">
      <div className="font-semibold">{title}</div>
      <p className="mt-1">{children}</p>
    </div>
  );
}
