import type { ComponentProps } from "react";

export function KeyboardKey(props: ComponentProps<"kbd">) {
  return <kbd className="text-white rounded-md bg-gray-700 py-0.5 px-2" {...props} />;
}
