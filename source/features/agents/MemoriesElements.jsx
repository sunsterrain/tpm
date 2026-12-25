import { Box } from "../../shared/ui/Box.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function MemoryColumn(props) {
  return (
    <Column fullWidth className="min-h-full" px="6" pt="6" pb="6" {...props} />
  );
}

export function MemoriesIntroduction(props) {
  return (
    <Box textSize="sm" mt="2" tone="captionGray" maxWidth="2xl" {...props} />
  );
}

export function GiveYourAiAMemoryColumn(props) {
  return (
    <Column
      fullWidth
      growWide
      align="center"
      justify="center"
      textAlign="center"
      px="4"
      py="10"
      {...props}
    />
  );
}

export function MemoryBookmarkTile(props) {
  return (
    <Stack
      tone="link"
      fill="blue"
      layout="row"
      align="center"
      justify="center"
      rounded="3xl"
      w="20"
      className="h-20"
      {...props}
    />
  );
}

export function GiveYourAiAMemoryHeading(props) {
  return <Heading level={3} mt="5" scale="xl" weight="semibold" {...props} />;
}

export function MemoriesExplanation(props) {
  return <Paragraph mt="2" maxWidth="lg" scale="sm" tone="body" {...props} />;
}

export function EnableMemoryCard(props) {
  return (
    <Box
      line="slate"
      textAlign="center"
      pt="5"
      borderTop
      className="@[600px]:pt-6"
      {...props}
    />
  );
}
