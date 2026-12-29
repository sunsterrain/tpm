import type { ComponentProps } from "react";

export function ProviderCardLabel(props: ComponentProps<"label">) {
  return <label className="min-w-0 truncate text-sm font-semibold" {...props} />;
}
