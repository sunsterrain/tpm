import type { ComponentProps } from "react";

export function ImportErrorHeading(props: ComponentProps<"h2">) {
  return <h2 className="text-lg text-red-500 text-center my-10" {...props} />;
}
