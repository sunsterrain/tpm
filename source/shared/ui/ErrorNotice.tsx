import type { ComponentProps } from "react";

// A red box for an error message.
// Every other prop goes to Stack, so spacing and size are props here too.
export function ErrorNotice(props: ComponentProps<"div">) {
  return (
    <div
      className="rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
      {...props}
    />
  );
}
