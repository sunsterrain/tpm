import type { ComponentProps } from "react";

export function TagsEmptyNote(props: ComponentProps<"p">) {
  return <p className="py-2 text-sm text-gray-500 dark:text-gray-400 text-center" {...props} />;
}
