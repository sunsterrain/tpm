import type { ComponentProps } from "react";

export function AccentIconBadge(props: ComponentProps<"div">) {
  return <div className="p-1.5 rounded-full text-white bg-blue-600 h-fit" {...props} />;
}
