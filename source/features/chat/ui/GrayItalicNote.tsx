import type { ComponentProps } from "react";

export function GrayItalicNote(props: ComponentProps<"i">) {
  return <i className="text-gray-500 text-xs" {...props} />;
}
