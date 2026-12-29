import type { ComponentProps } from "react";

export function CenteredFeedMessage(props: ComponentProps<"div">) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 text-center px-6" {...props} />
  );
}
