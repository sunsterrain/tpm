import { Row } from "../Row.tsx";
import type { ComponentProps } from "react";

export function AnimatedTabTrack(props: ComponentProps<typeof Row>) {
  return <Row position="relative" rounded="xl" shrinkNone transition="all" {...props} />;
}
