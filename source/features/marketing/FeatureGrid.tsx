import { Stack } from "../../shared/ui/Stack.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ReactNode } from "react";

export function FeatureGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Stack
      layout="grid"
      gap="3"
      fullWidth
      columnsAt1000="3"
      columns="1"
      mx="auto"
      maxWidth="6xl"
      className={joinClassNames("auto-rows-[23rem] @[600px]:grid-cols-2", className)}
    >
      {children}
    </Stack>
  );
}
