import { Stack } from "../../../shared/ui/Stack.jsx";

export function SidebarContentColumn(props) {
  return (
    <Stack
      layout="column"
      grow
      minHeightZero
      noPrint
      className="bg-gray-800 max-w-[100vw]"
      {...props}
    />
  );
}

export function DemoInstanceLabel(props) {
  return (
    <Stack
      textAlign="center"
      textSize="xs"
      extraClassName="text-gray-500"
      my="1"
      {...props}
    />
  );
}
