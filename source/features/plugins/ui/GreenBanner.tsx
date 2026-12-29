import type { ComponentProps } from "react";

export function GreenBanner(props: ComponentProps<"div">) {
  return (
    <div
      className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
      {...props}
    />
  );
}
