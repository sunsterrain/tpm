import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function ListeningColumn(props) {
  return (
    <Column
      align="center"
      justify="center"
      gap="4"
      fullWidth
      padding="2"
      {...props}
    />
  );
}

export function ListeningCard(props) {
  return (
    <Box
      padding="4"
      textSize="lg"
      tone="captionGray"
      className="font-light"
      {...props}
    />
  );
}

export function RecorderButtonFrame(props) {
  return (
    <Stack
      textAlign="center"
      my="2"
      position="relative"
      isolate
      padding="1"
      {...props}
    />
  );
}

export function RecorderLevelRing(props) {
  return (
    <svg
      className="w-full h-full absolute top-0 start-0 z-[-1] text-red-500"
      {...props}
    />
  );
}

export function RecorderHint(props) {
  return (
    <Stack
      tone="captionGray"
      textSize="sm"
      padding="4"
      textAlign="center"
      {...props}
    />
  );
}

export function TranscribingRow(props) {
  return (
    <CenteredRow
      tone="captionGray"
      textSize="lg"
      extraClassName="font-light"
      padding="4"
      gap="2"
      {...props}
    />
  );
}

export function TranscriptBox(props) {
  return (
    <Stack
      textAlign="start"
      py="2"
      px="4"
      fill="grayMist"
      rounded="md"
      extraClassName="max-w-lg"
      {...props}
    />
  );
}

export function WhisperRecorderDownloadLinkFrame(props) {
  return (
    <Anchor
      layout="row"
      tone="accentLight"
      cursor="pointer"
      underlineOnHover
      className="disabled:no-underline disabled:cursor-default space-x-1"
      {...props}
    />
  );
}
