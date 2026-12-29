import { Stack } from "../../../shared/ui/Stack.tsx";
import { StickyListHeader } from "./StickyListHeader.tsx";
import type { ReactNode } from "react";

export function ResultGroup({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div>
      <StickyListHeader>{title}</StickyListHeader>
      <Stack space="1">{children}</Stack>
    </div>
  );
}
