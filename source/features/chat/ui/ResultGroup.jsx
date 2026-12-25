import { Stack } from "../../../shared/ui/Stack.jsx";
import { StickyListHeader } from "./StickyListHeader.jsx";

export function ResultGroup({ title, children }) {
  return (
    <div>
      <StickyListHeader>{title}</StickyListHeader>
      <Stack space="1">{children}</Stack>
    </div>
  );
}
