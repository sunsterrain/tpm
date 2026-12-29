import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function StoreItemCard(props: ComponentProps<typeof Row>) {
  return (
    <Row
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
