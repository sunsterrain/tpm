import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function FeatureUnavailableNotice(props: StackProps) {
  return (
    <Box
      tone="danger"
      fill="page"
      rounded="md"
      textSize="xs"
      weight="semibold"
      px="4"
      py="2"
      bordered
      className="border-red-500"
      {...props}
    />
  );
}
