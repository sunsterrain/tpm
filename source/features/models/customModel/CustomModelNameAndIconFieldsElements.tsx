import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function CustomModelIcon(props: ComponentProps<"img">) {
  return (
    <img
      className="w-11 h-11 rounded-xl object-cover border border-slate-900/20 dark:border-white/20"
      {...props}
    />
  );
}

export function ModelIconLabel(props: StackProps) {
  return (
    <Stack
      tone="body"
      layout="row"
      align="center"
      justify="center"
      rounded="xl"
      textSize="xs"
      bordered
      h="11"
      w="11"
      dashed
      className="border-slate-900/20 dark:border-white/20"
      {...props}
    />
  );
}
