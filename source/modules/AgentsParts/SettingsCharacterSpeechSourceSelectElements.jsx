import { Box } from "../components/ui/Box.jsx";

export function TestAudioCard(props) {
  return (
    <Box
      space="4"
      mt="4"
      ps="4"
      sideLine="startThick"
      className="dark:border-zinc-600"
      {...props}
    />
  );
}
