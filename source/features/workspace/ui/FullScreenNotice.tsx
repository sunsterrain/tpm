import { Column } from "../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function FullScreenNotice(props: StackProps) {
  return (
    <Column
      align="center"
      justify="center"
      gap="4"
      padding="6"
      fill="grayMist"
      minScreen
      {...props}
    />
  );
}
