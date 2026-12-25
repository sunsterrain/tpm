import { Box } from "../../components/ui/Box.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { SummaryLine } from "../../components/ui/SummaryLine.jsx";

export function ImportNotice(props) {
  return (
    <Stack
      tone="label"
      layout="row"
      align="start"
      gap="3"
      textSize="sm"
      className="sm:text-base"
      {...props}
    />
  );
}

export function ImportItemRow(props) {
  return (
    <Row
      gap="3"
      rounded="xl"
      bordered
      line="slate"
      fill="mist"
      padding="3"
      minZero
      {...props}
    />
  );
}

export function ImportItemCount(props) {
  return (
    <Box tone="strong" textSize="base" weight="semibold" tabular {...props} />
  );
}

export function WarningTriangleIconRow(props) {
  return (
    <Row
      gap="2"
      rounded="xl"
      className="bg-amber-50"
      padding="3"
      textSize="sm"
      extraClassName="text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
      {...props}
    />
  );
}

export function ImportDataSkippedChatToggle(props) {
  return (
    <SummaryLine
      cursor="pointer"
      underlineOnHover
      className="max-w-[300px] mx-auto"
      {...props}
    />
  );
}
