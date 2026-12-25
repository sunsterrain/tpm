import { Stack } from "../../../shared/ui/Stack.jsx";

export function SidebarContentColumn(props) {
  return (
    <Stack
      layout="column"
      grow
      minHeightZero
      noPrint
      className="jsx-7078ffb922cb3c38 bg-gray-800 max-w-[100vw]"
      {...props}
    />
  );
}

export function DemoInstanceLabel(props) {
  return (
    <Stack
      className="jsx-7078ffb922cb3c38"
      textAlign="center"
      textSize="xs"
      extraClassName="text-gray-500"
      my="1"
      {...props}
    />
  );
}
