import { TableCell } from "../../../shared/ui/TableCell.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ModelTableCell(props: TextProps) {
  return <TableCell tone="label" scale="sm" px="4" py="2" {...props} />;
}
