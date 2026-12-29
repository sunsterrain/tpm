import type { ComponentProps } from "react";

export function MutedTableCell(props: ComponentProps<"td">) {
  return (
    <td className="whitespace-nowrap p-3 text-sm text-slate-500 dark:text-slate-400" {...props} />
  );
}
