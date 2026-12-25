import { Box } from "../components/ui/Box.jsx";

export function SpeechUnsupportedNotice(props) {
  return (
    <Box
      padding="4"
      textAlign="center"
      tone="captionGray"
      className="text-red-500"
      {...props}
    />
  );
}
