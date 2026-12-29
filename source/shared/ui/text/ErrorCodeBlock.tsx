import { CodeText } from "../CodeText.tsx";
import type { TextProps } from "../Text.tsx";

export function ErrorCodeBlock(props: TextProps) {
  return <CodeText scale="xs" block my="2" px="2" maxWidth="full" scroll="auto" {...props} />;
}
