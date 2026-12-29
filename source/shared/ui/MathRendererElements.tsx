import { Column } from "./Column.tsx";
import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

export function MathBlockColumn(props: StackProps) {
  return (
    <Column align="end" justify="end" gap="2" textAlign="center" mb="2" responsiveRow {...props} />
  );
}

export function MathBlockToolbar(props: StackProps) {
  return (
    <Stack
      layout="inline"
      gap="1"
      padding="0.5"
      rounded="md"
      shadow="sm"
      ms="auto"
      isolate
      className="bg-gray-200 dark:bg-gray-800"
      {...props}
    />
  );
}
