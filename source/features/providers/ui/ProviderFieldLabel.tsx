import type { ComponentProps } from "react";

export function ProviderFieldLabel(props: ComponentProps<"label">) {
  return (
    <label
      className="dark:text-white text-slate-900 text-sm font-semibold leading-5 antialiased"
      {...props}
    />
  );
}
