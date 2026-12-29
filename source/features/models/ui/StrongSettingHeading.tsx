import type { ComponentProps } from "react";

export function StrongSettingHeading(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center antialiased text-sm font-semibold gap-2 text-slate-900 dark:text-white leading-5"
      {...props}
    />
  );
}
