import { Stack } from "../../shared/ui/Stack.jsx";

export function ReviewSiteGrid({ roomy, ...props }) {
  return (
    <Stack
      layout="grid"
      align="center"
      justify="center"
      gapX="5"
      columns="2"
      mx="auto"
      fitWidth
      className={roomy ? "@[650px]:grid-cols-4" : "@[465px]:grid-cols-4"}
      {...props}
    />
  );
}
