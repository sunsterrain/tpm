import { Stack } from "../ui/Stack.jsx";

export function CenteredNoticeText(props) {
  return (
    <Stack
      weight="medium"
      textAlign="center"
      tone="grayPlain"
      maxWidth="md"
      mx="auto"
      {...props}
    />
  );
}
