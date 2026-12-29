import type { ComponentProps } from "react";

export function RoundAvatar(props: ComponentProps<"span">) {
  return <span className="block w-7 h-7 rounded-full overflow-hidden" {...props} />;
}
