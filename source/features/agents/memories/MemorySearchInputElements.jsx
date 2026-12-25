import { Box } from "../../../shared/ui/Box.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";

export function MemoriesEmptyMessage(props) {
  return (
    <Box
      tone="soft"
      fullWidth
      rounded="xl"
      textSize="sm"
      textAlign="center"
      px="4"
      py="8"
      dashed
      sideLine="thick"
      className="border-slate-300 dark:border-slate-600"
      {...props}
    />
  );
}

export function MemoryItem(props) {
  return (
    <Row
      gap="3"
      rounded="xl"
      px="2"
      py="2"
      className="hover:bg-slate-100 dark:hover:bg-white/10"
      {...props}
    />
  );
}

export function MemoryItemOpenButton(props) {
  return (
    <Button
      layout="plainRow"
      gap="3"
      align="start"
      cursor="pointer"
      grow
      minWidthNone
      className="items-start"
      {...props}
    />
  );
}

export function MemoryItemTitle(props) {
  return (
    <Box
      weight="semibold"
      truncate
      tone="slateStrong"
      className="dark:text-slate-100"
      {...props}
    />
  );
}

export function MemorySearchRow(props) {
  return <WrappingRow mt="1" align="center" gapX="2" gapY="1" {...props} />;
}
