import { Text } from "./Text.tsx";

export const highlightMatches = (text: string, searchRegex: any) =>
  text.split(searchRegex).map((item, index) =>
    index % 2 == 1 ? (
      <Text tone="blackPlain" fill="yellow" key={index}>
        {item}
      </Text>
    ) : (
      item
    ),
  );
