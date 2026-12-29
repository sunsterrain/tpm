import type { ComponentProps } from "react";

export function ImportLoadingHeading(props: ComponentProps<"h2">) {
  return (
    <h2 className="text-lg text-center my-10 flex items-center justify-center gap-2" {...props} />
  );
}
