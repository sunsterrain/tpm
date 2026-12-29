import { Heading } from "../../../shared/ui/Heading.tsx";
import type { ComponentProps } from "react";

export function CapsSectionHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={4} scale="xs" weight="semibold" caps tone="soft" mb="2" {...props} />;
}
