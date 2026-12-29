import { Heading } from "../../../shared/ui/Heading.tsx";
import type { ComponentProps } from "react";

export function PluginTitleHeading(props: ComponentProps<typeof Heading>) {
  return <Heading minZero scale="xl2" weight="semibold" layout="rowStart" gap="2" {...props} />;
}
