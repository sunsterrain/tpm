import { Stack } from "../components/ui/Stack.jsx";

export function NoPromptsYetSection(props) {
  return <Stack fullWidth maxWidth="md" mx="auto" px="4" {...props} />;
}

export function CreateNewPromptSection(props) {
  return (
    <Stack
      hidden
      className="sm:flex"
      justify="center"
      gap="2"
      mb="6"
      {...props}
    />
  );
}
