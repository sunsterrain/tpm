import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";

export function MemoryDialogTitle(props) {
  return (
    <Heading
      level={3}
      scale="lg"
      weight="semibold"
      className="leading-snug"
      tone="strong"
      {...props}
    />
  );
}

export function MemoryUpdatedRow(props) {
  return <WrappingRow mt="2" align="center" gapX="2" gapY="1" {...props} />;
}

export function MemoryDialogBody(props) {
  return (
    <Stack
      rounded="xl"
      mt="4"
      px="4"
      py="3"
      overflow="yAuto"
      scrollbar
      fill="mist"
      className="max-h-[50vh]"
      {...props}
    />
  );
}

export function MemoryDetailText(props) {
  return (
    <Paragraph tone="ink" scale="sm" leading="relaxed" preLine {...props} />
  );
}
