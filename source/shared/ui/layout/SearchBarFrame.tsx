import { Row } from "../Row.tsx";
import type { ComponentProps } from "react";

export function SearchBarFrame(props: ComponentProps<typeof Row>) {
  return <Row antialiased rounded="xl" position="relative" h="11" {...props} />;
}
