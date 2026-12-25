import { Stack } from "../Stack.jsx";
import { StickyListHeader } from "../common/StickyListHeader.jsx";

export function ResultGroup({ title, children }) {
  return (
    <div>
      <StickyListHeader>{title}</StickyListHeader>
      <Stack space="1">{children}</Stack>
    </div>
  );
}
