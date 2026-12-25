import { Stack } from "../../components/ui/Stack.jsx";

export function NewVersionAlertSection(props) {
  return (
    <Stack
      fill="blue"
      layout="row"
      align="center"
      gap="3"
      padding="2.5"
      rounded="xl"
      className="ring-1 ring-inset ring-blue-100 dark:ring-blue-400/20"
      {...props}
    />
  );
}
