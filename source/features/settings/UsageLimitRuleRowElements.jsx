import { Stack } from "../../shared/ui/Stack.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { TableCell } from "../../shared/ui/TableCell.jsx";

export function UsageLimitMetricCell(props) {
  return <TableCell tone="strong" scale="sm" weight="medium" padding="3" {...props} />;
}

export function EveryHoursRow(props) {
  return <Row minZero className="items-baseline" gapX="2" align="none" {...props} />;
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

export function UsageRuleTableRow({ startsGroup, ...props }) {
  return (
    <tr className={startsGroup ? "border-t border-slate-100 dark:border-white/5" : ""} {...props} />
  );
}

export function UsageFill({ reached, nearlyReached, ...props }) {
  return (
    <Stack
      rounded="full"
      fullHeight
      transition="all"
      className={reached ? "bg-red-500" : nearlyReached ? "bg-yellow-500" : "bg-green-500"}
      {...props}
    />
  );
}
