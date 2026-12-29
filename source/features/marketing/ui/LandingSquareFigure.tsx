import type { ComponentProps } from "react";

export function LandingSquareFigure(props: ComponentProps<"div">) {
  return <div className="max-w-[450px] w-full mx-auto aspect-square shrink-0" {...props} />;
}
