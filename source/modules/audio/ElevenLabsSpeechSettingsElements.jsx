import { Box } from "../components/ui/Box.jsx";

export function ElevenModelWarning(props) {
  return (
    <Box
      line="redSoft"
      padding="2"
      rounded="lg"
      textSize="xs"
      mt="2"
      bordered
      tone="red"
      fill="danger"
      className="dark:text-red-500 dark:bg-red-900/10"
      {...props}
    />
  );
}
