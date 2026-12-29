import { Column } from "../Column.tsx";
import type { StackProps } from "../Stack.tsx";

export function MenuScrollSection(props: StackProps) {
  return <Column pb="2" borderBottom line="slate" grow minHeightZero {...props} />;
}
