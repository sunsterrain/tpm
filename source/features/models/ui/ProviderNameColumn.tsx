import type { ComponentProps } from "react";

export function ProviderNameColumn(props: ComponentProps<"span">) {
  return <span className="flex-1 gap-0.5 flex flex-col truncate items-start" {...props} />;
}
