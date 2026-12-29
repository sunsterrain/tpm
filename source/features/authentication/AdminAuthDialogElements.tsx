import { Heading } from "../../shared/ui/Heading.tsx";
import type { ComponentProps } from "react";

export function AdminAuthPanel(props: ComponentProps<"div">) {
  return <div className="antialiased bg-white -m-4 sm:-m-6 p-4 sm:p-6" {...props} />;
}

export function AdminAuthHeading(props: ComponentProps<typeof Heading>) {
  return <Heading mt="6" scale="xl" weight="semibold" tone="slateStrong" {...props} />;
}
