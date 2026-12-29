import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function ReviewSiteGrid({
  roomy,
  ...props
}: Omit<StackProps, "roomy"> & { roomy: boolean }) {
  return (
    <Stack
      layout="grid"
      align="center"
      justify="center"
      gapX="5"
      columns="2"
      mx="auto"
      fitWidth
      className={roomy ? "@[650px]:grid-cols-4" : "@[465px]:grid-cols-4"}
      {...props}
    />
  );
}
