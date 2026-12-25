import { CodeText } from "../ui/CodeText.jsx";

export function ErrorCodeBlock(props) {
  return (
    <CodeText
      scale="xs"
      block
      my="2"
      px="2"
      maxWidth="full"
      scroll="auto"
      {...props}
    />
  );
}
