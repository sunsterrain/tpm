import type { ComponentProps } from "react";

export function ExampleQuote(props: ComponentProps<"span">) {
  return <span className="mt-2 ps-3 border-s-2 flex flex-col italic" {...props} />;
}
