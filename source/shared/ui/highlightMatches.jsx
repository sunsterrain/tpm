import { Text } from "./Text.jsx";

export const highlightMatches = (text, searchRegex) =>
  text.split(searchRegex).map((item, index) =>
    index % 2 == 1 ? (
      <Text tone="blackPlain" fill="yellow" key={index}>
        {item}
      </Text>
    ) : (
      item
    ),
  );
