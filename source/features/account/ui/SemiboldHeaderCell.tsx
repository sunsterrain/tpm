import type { ComponentProps } from "react";

export function SemiboldHeaderCell(props: ComponentProps<"th">) {
  return (
    <th
      className="font-semibold px-3 py-3.5 text-start text-sm text-slate-900 dark:text-white"
      {...props}
    />
  );
}
