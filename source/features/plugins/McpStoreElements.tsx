import { Heading } from "../../shared/ui/Heading.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import type { ComponentProps } from "react";

export function McpsStoreItem(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      fullWidth
      padding="4"
      gap="2"
      rounded="xl"
      bordered
      line="slate"
      highlight="glass"
      group
      cursor="pointer"
      {...props}
    />
  );
}

export function McpStoreItemTitle(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} weight="semibold" scale="sm" lineClamp="2" {...props} />;
}
