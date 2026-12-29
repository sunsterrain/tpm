import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function EmptyStateSampleCard(props: StackProps) {
  return (
    <Stack
      fill="raised"
      layout="row"
      align="center"
      gap="2"
      rounded="xl"
      px="3"
      py="2.5"
      bordered
      line="grayFaint"
      shadow="sm"
      className="dark:border-zinc-700"
      {...props}
    />
  );
}
