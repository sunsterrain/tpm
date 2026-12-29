import type { ComponentProps } from "react";

export function CenteredEmptyState(props: ComponentProps<"div">) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-8 text-center" {...props} />
  );
}
