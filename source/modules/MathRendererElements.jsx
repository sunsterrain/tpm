import { Column } from "./components/ui/Column.jsx";
import { Stack } from "./components/ui/Stack.jsx";

export function MathBlockColumn(props) {
  return (
    <Column
      align="end"
      justify="end"
      gap="2"
      textAlign="center"
      mb="2"
      responsiveRow
      {...props}
    />
  );
}

export function MathBlockToolbar(props) {
  return (
    <Stack
      layout="inline"
      gap="1"
      padding="0.5"
      rounded="md"
      shadow="sm"
      ms="auto"
      isolate
      className="bg-gray-200 dark:bg-gray-800"
      {...props}
    />
  );
}
