import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function OpenRouterModelTable(props: StackProps) {
  return (
    <Stack
      fullWidth
      textSize="sm"
      className="max-h-[400px]"
      overflow="auto"
      scrollbar
      rounded="xl"
      bordered
      extraClassName="border-slate-200 dark:border-white/10"
      {...props}
    />
  );
}

export function OpenRouterTableHead(props: ComponentProps<"thead">) {
  return (
    <thead
      className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white sticky top-0"
      {...props}
    />
  );
}

export function OpenRouterModelRow(props: ComponentProps<"tr">) {
  return (
    <tr
      className="border-b border-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 dark:border-slate-600"
      {...props}
    />
  );
}
