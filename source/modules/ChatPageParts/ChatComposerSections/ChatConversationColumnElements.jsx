import { Box } from "../../components/ui/Box.jsx";

export function ChooseCharacterPrompt(props) {
  return (
    <Box fullWidth layer="30" transition="all" duration="300" {...props} />
  );
}

export function ChooseCharacterText(props) {
  return (
    <Box
      padding="4"
      textAlign="center"
      tone="captionGray"
      fill="white"
      className="dark:bg-gray-950"
      {...props}
    />
  );
}
