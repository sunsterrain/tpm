import { Row } from "../Row.tsx";
import type { ComponentProps } from "react";

export function DialogButtonRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      className="flex-col-reverse"
      responsiveRow
      extraClassName="sm:justify-end"
      gap="2"
      align="none"
      {...props}
    />
  );
}
