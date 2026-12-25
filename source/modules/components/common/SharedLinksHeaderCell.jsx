import { TableHeader } from "../ui/TableHeader.jsx";

export function SharedLinksHeaderCell(props) {
  return (
    <TableHeader
      tone="grayStrong"
      scale="sm"
      weight="semibold"
      layout="start"
      px="3"
      {...props}
    />
  );
}
