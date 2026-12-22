// A group of search results under a header that stays in view.
import { Stack } from "../ui/Stack.jsx";
import { StickyListHeader } from "../common/StickyListHeader.jsx";
export function ResultGroup({ title, children }) {
  return (
    <div>
      <StickyListHeader>{title}</StickyListHeader>
      <Stack space="1">{children}</Stack>
    </div>
  );
}
