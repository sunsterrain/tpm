import { List } from "../components/ui/List.jsx";
import { Row } from "../components/ui/Row.jsx";

export function TagInputTagItem(props) {
  return (
    <Row
      bordered
      line="medium"
      className="dark:border-gray-500"
      rounded="md"
      px="2"
      py="0.5"
      gap="2"
      extraClassName="hover:border-blue-500 dark:hover:border-blue-500"
      group
      cursor="pointer"
      {...props}
    />
  );
}

export function TagInputSuggestionList(props) {
  return (
    <List
      tone="black"
      line="grayMid"
      fill="page"
      fullWidth
      position="absolute"
      rounded="lg"
      weight="medium"
      mt="1"
      overflow="hidden"
      bordered
      layer="10"
      edges="start"
      shadow="lg"
      scroll="y"
      className="top-full max-h-60"
      {...props}
    />
  );
}
