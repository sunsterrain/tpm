import { Stack } from "../../../shared/ui/Stack.jsx";

export function NoResultsSection(props) {
  return (
    <Stack
      space="1"
      extraClassName="text-gray-500"
      textAlign="center"
      my="2"
      {...props}
    />
  );
}
