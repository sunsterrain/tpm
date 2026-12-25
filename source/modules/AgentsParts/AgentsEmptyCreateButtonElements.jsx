import { Stack } from "../components/ui/Stack.jsx";

export function NoAgentsYetSection(props) {
  return <Stack fullWidth maxWidth="lg" mx="auto" px="4" {...props} />;
}

export function CreateYourFirstAiAgentSection(props) {
  return (
    <Stack
      hidden
      className="sm:flex"
      justify="center"
      mt="10"
      mb="20"
      {...props}
    />
  );
}
