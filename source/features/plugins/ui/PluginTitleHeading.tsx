import type { ComponentProps } from "react";

export function PluginTitleHeading(props: ComponentProps<"h2">) {
  return (
    <h2
      className="min-w-0 text-2xl font-semibold flex items-center justify-start gap-2"
      {...props}
    />
  );
}
