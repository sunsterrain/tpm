import type { ComponentProps } from "react";

export function BlueSummary(props: ComponentProps<"summary">) {
  return <summary className="cursor-pointer text-sm text-blue-500 hover:underline" {...props} />;
}
