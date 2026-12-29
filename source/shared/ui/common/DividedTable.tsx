import type { ComponentProps } from "react";

export function DividedTable(props: ComponentProps<"table">) {
  return (
    <table
      className="w-full min-w-[540px] divide-y divide-slate-900/10 dark:divide-white/10"
      {...props}
    />
  );
}
