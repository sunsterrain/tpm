import type { ComponentProps } from "react";

export function NoWrapHeaderCell(props: ComponentProps<"th">) {
  return (
    <th
      className="whitespace-nowrap font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white"
      {...props}
    />
  );
}
