import { Stack } from "../../shared/ui/Stack.jsx";

export function ReviewSiteGrid(props) {
  return (
    <Stack
      layout="grid"
      align="center"
      justify="center"
      gapX="5"
      columns="2"
      mx="auto"
      fitWidth
      {...props}
    />
  );
}
