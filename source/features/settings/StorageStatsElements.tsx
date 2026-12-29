import { Button } from "../../shared/ui/Button.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function DebugPagesSection(props: StackProps) {
  return <Stack mt="6" borderTop line="zinc" pt="4" {...props} />;
}

export function StorageStatsDebugPagesButton(props: ButtonProps) {
  return (
    <Button
      layout="row"
      tone="gray"
      scale="sm"
      className="hover:text-gray-900 dark:hover:text-white"
      {...props}
    />
  );
}
