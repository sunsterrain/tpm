import { StickyListHeader } from "./StickyListHeader.tsx";
import type { ReactNode } from "react";

export function ResultGroup({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div>
      <StickyListHeader>{title}</StickyListHeader>
      <div className="space-y-1">{children}</div>
    </div>
  );
}
