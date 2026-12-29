import type { ComponentProps } from "react";

export function EmptyStateHeading(props: ComponentProps<"h3">) {
  return <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2" {...props} />;
}
