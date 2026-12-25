import { Text } from "../ui/Text.jsx";

export function AttachmentNameLabel(props) {
  return (
    <Text
      layout="inlineFlex"
      alignItems="center"
      gap="1"
      tone="grayMuted"
      {...props}
    />
  );
}
