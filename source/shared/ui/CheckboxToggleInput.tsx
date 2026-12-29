import type { ComponentProps } from "react";

export function CheckboxToggleInput(props: ComponentProps<"input">) {
  return (
    <input
      className="w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
      {...props}
    />
  );
}
