import { TableHeader } from "../../shared/ui/TableHeader.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function GlobalHeaderCell(props: TextProps) {
  return (
    <TableHeader
      tone="strong"
      scale="sm"
      weight="semibold"
      layout="start"
      truncate
      px="3"
      py="3"
      {...props}
    />
  );
}
