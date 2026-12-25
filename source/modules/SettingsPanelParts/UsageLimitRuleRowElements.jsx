import { Box } from "../components/ui/Box.jsx";
import { Row } from "../components/ui/Row.jsx";
import { TableCell } from "../components/ui/TableCell.jsx";

export function UsageLimitMetricCell(props) {
  return (
    <TableCell
      tone="strong"
      scale="sm"
      weight="medium"
      padding="3"
      {...props}
    />
  );
}

export function EveryHoursRow(props) {
  return (
    <Row minZero className="items-baseline" gapX="2" align="none" {...props} />
  );
}

export function UsageLimitTrack(props) {
  return (
    <Box
      fullWidth
      rounded="full"
      mt="1.5"
      overflow="hidden"
      fill="slatePlain"
      className="h-2 dark:bg-white/20"
      {...props}
    />
  );
}
