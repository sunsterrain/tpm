import { Stack } from "../ui/Stack.jsx";

export function EmptyStateSampleCard(props) {
  return (
    <Stack
      fill="raised"
      layout="row"
      align="center"
      gap="2"
      rounded="xl"
      px="3"
      py="2.5"
      bordered
      line="grayFaint"
      shadow="sm"
      className="dark:border-zinc-700"
      {...props}
    />
  );
}
