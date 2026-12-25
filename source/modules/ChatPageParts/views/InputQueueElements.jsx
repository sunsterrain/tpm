import { Box } from "../../components/ui/Box.jsx";
import { Row } from "../../components/ui/Row.jsx";

export function QueueCard(props) {
  return (
    <Box
      fill="grayDim"
      space="2"
      padding="4"
      rounded="md"
      shadow="md"
      className="dark:text-gray-200 text-gray-900 max-w-[200px]"
      {...props}
    />
  );
}

export function QueueRow(props) {
  return (
    <Row
      weight="semibold"
      justify="start"
      gap="2"
      tone="captionGray"
      {...props}
    />
  );
}

export function QueuedMessage(props) {
  return (
    <Box
      line="gray"
      rounded="base"
      textSize="sm"
      my="1"
      px="2"
      py="1"
      bordered
      truncate
      fill="white"
      className="dark:bg-gray-900"
      {...props}
    />
  );
}
