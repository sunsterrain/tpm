import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function FirstSyncPopupSection(props: StackProps) {
  return <Stack px="6" py="8" pxSm="8" pySm="10" {...props} />;
}

export function PutToBackgroundSection(props: StackProps) {
  return (
    <Stack
      mt="8"
      borderTop
      line="grayFaint"
      pt="5"
      textAlign="center"
      extraClassName="dark:border-gray-800"
      {...props}
    />
  );
}
