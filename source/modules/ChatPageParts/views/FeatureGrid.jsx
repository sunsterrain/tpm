import { Stack } from "../../components/ui/Stack.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
export function FeatureGrid({ children, className }) {
  return (
    <Stack
      layout="grid"
      gap="3"
      fullWidth
      columnsAt1000="3"
      columns="1"
      mx="auto"
      maxWidth="6xl"
      className={joinClassNames(
        "auto-rows-[23rem] @[600px]:grid-cols-2",
        className,
      )}
    >
      {children}
    </Stack>
  );
}
