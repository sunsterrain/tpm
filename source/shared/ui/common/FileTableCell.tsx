import { TableCell } from "../TableCell.tsx";
import type { TextProps } from "../Text.tsx";

export function FileTableCell(props: TextProps) {
  return <TableCell tone="soft" scale="sm" nowrap padding="3" {...props} />;
}
