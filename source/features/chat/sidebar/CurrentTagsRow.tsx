import { Row } from "../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";

export function CurrentTagsRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      mt="6"
      textAlign="start"
      textSize="sm"
      align="end"
      spaceX="2"
      className="sm:space-x-4"
      {...props}
    />
  );
}
