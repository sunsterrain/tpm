import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ConnectorLinkLine(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      grow
      minZero
      px="2"
      tone="grayFaint"
      className="dark:text-gray-500 self-start pt-[28px] sm:pt-[32px]"
      {...props}
    />
  );
}
