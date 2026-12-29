import { TableCell } from "../TableCell.tsx";
import type { TextProps } from "../Text.tsx";

export function GrayTableCell(props: TextProps) {
  return <TableCell tone="captionGray" scale="sm" px="3" py="4" {...props} />;
}
