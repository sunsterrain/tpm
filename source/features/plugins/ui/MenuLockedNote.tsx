import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function MenuLockedNote(props: StackProps) {
  return (
    <Stack
      padding="2"
      textSize="sm"
      weight="semibold"
      className="text-gray-600 dark:text-slate-400"
      {...props}
    />
  );
}
