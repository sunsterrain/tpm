import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function OverlappingIconBadge(props: StackProps) {
  return (
    <Stack
      ringLine="white"
      layout="row"
      align="center"
      justify="center"
      rounded="full"
      fill="slatePlain"
      layer="10"
      className="p-[3px] dark:bg-slate-800"
      {...props}
    />
  );
}
