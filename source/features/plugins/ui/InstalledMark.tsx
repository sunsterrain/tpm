import type { ComponentProps } from "react";

export function InstalledMark(props: ComponentProps<"p">) {
  return (
    <p
      className="text-green-600 dark:text-green-400 flex items-center justify-center gap-2"
      {...props}
    />
  );
}
