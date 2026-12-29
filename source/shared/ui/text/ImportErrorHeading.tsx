import { Heading } from "../Heading.tsx";
import type { ComponentProps } from "react";

export function ImportErrorHeading(props: ComponentProps<typeof Heading>) {
  return <Heading scale="lg" tone="error" layout="center" my="10" {...props} />;
}
