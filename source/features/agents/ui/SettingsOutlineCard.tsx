import type { ComponentProps } from "react";

export function SettingsOutlineCard(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-2xl border border-slate-200 p-4 dark:border-slate-700 sm:p-5"
      {...props}
    />
  );
}
