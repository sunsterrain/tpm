import { Row } from "../../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function SearchWebRow(props: ComponentProps<typeof Row>) {
  return <Row justify="start" gap="2" fullWidth mb="2" {...props} />;
}
