import { Text } from "./Text.jsx";

export const highlightMatches = (props, searchRegex) =>
  props.split(searchRegex).map((item, index) =>
    index % 2 == 1 ? (
      <Text tone="blackPlain" fill="yellow" key={index}>
        {item}
      </Text>
    ) : (
      item
    ),
  );
