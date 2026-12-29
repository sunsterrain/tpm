import { Stack } from "../../shared/ui/Stack.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { TableCell } from "../../shared/ui/TableCell.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function UsageLimitMetricCell(props: TextProps) {
  return <TableCell tone="strong" scale="sm" weight="medium" padding="3" {...props} />;
}

export function EveryHoursRow(props: ComponentProps<typeof Row>) {
  return <Row minZero className="items-baseline" gapX="2" align="none" {...props} />;
}

export function UsageLimitTrack(props: StackProps) {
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

export function UsageRuleTableRow({
  startsGroup,
  ...props
}: Omit<ComponentProps<"tr">, "startsGroup"> & { startsGroup: boolean }) {
  return (
    <tr className={startsGroup ? "border-t border-slate-100 dark:border-white/5" : ""} {...props} />
  );
}

type UsageFillProps = Omit<StackProps, "reached" | "nearlyReached"> & {
  reached: boolean;
  nearlyReached: boolean;
};

export function UsageFill({ reached, nearlyReached, ...props }: UsageFillProps) {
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
