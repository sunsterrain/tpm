import { Box } from "../components/ui/Box.jsx";
import { List } from "../components/ui/List.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function ComparisonColumnHeading(props) {
  return (
    <Box
      tone="bodyLight"
      textSize="sm"
      weight="semibold"
      px="5"
      py="4"
      className="col-span-3"
      {...props}
    />
  );
}

export function TypingMindRow(props) {
  return <Row gap="2" mx="auto" px="5" py="4" {...props} />;
}

export function ChatGptPlusClaudeProSection(props) {
  return (
    <Stack
      mx="auto"
      className="col-span-4"
      px="5"
      py="4"
      textSize="base"
      weight="semibold"
      {...props}
    />
  );
}

export function ComparisonTableCard(props) {
  return (
    <Stack overflow="hidden" rounded="2xl" bordered line="glass" {...props} />
  );
}

export function ComparisonFeatureLabel(props) {
  return <Stack textSize="sm" weight="semibold" px="5" py="4" {...props} />;
}

export function ComparisonHighlight(props) {
  return (
    <Box
      position="absolute"
      rounded="2xl"
      line="blue"
      edges="row"
      clickThrough
      sideLine="thick"
      className="start-[25%] w-[41.6667%]"
      {...props}
    />
  );
}

export function TypingMindList(props) {
  return (
    <List
      line="glass"
      rounded="2xl"
      overflow="hidden"
      bordered
      from="onlyPhone"
      {...props}
    />
  );
}

export function TypingMindCard(props) {
  return (
    <Box
      space="2"
      padding="3"
      rounded="2xl"
      line="blueStrong"
      sideLine="thick"
      className="dark:border-blue-400"
      {...props}
    />
  );
}

export function ChatGptPlusClaudeProRow(props) {
  return (
    <Row gap="1.5" textSize="base" weight="semibold" tone="label" {...props} />
  );
}
