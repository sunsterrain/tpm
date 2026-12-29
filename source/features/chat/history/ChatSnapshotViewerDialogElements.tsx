import { Column } from "../../../shared/ui/Column.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ChatSnapshotColumn(props: StackProps) {
  return (
    <Column
      responsiveRow
      alignSm="center"
      justify="between"
      gap="3"
      pb="4"
      borderBottom
      extraClassName="border-slate-200 dark:border-white/10"
      {...props}
    />
  );
}

export function SnapshotLoadingRow(props: StackProps) {
  return <Stack layout="row" align="center" justify="center" py="16" {...props} />;
}
