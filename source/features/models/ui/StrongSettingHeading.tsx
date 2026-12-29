import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function StrongSettingHeading(props: ComponentProps<typeof Row>) {
  return (
    <Row antialiased textSize="sm" weight="semibold" gap="2" tone="strong" leading="5" {...props} />
  );
}
