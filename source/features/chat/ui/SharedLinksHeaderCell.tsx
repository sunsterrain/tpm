import { TableHeader } from "../../../shared/ui/TableHeader.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function SharedLinksHeaderCell(props: TextProps) {
  return (
    <TableHeader tone="grayStrong" scale="sm" weight="semibold" layout="start" px="3" {...props} />
  );
}
