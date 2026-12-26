import { Text } from "./Text.jsx";

// An underlined blue link inside a sentence.
// Every other prop goes to Text, so spacing and size are props here too.
export function InlineLink(props) {
  return <Text as="a" look="inlineLink" {...props} />;
}
