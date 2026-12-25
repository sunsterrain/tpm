import { Stack } from "../components/ui/Stack.jsx";

export function AlertCircleIconSection(props) {
  return (
    <Stack
      tone="dangerSoft"
      layout="row"
      align="start"
      gap="2"
      rounded="lg"
      textSize="sm"
      px="3"
      py="2"
      bordered
      line="danger"
      fill="danger"
      className="dark:border-red-700/50 dark:bg-red-900/30"
      {...props}
    />
  );
}
