import { TableHeader } from "../components/ui/TableHeader.jsx";

export function GlobalHeaderCell(props) {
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
