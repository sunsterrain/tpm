import { Box } from "../../../shared/ui/Box.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SearchResultHeading(props: StackProps) {
  return <Stack textSize="lg" weight="bold" textAlign="center" mb="4" {...props} />;
}

export function SearchResultBody(props: StackProps) {
  return (
    <Box
      fill="grayLight"
      padding="4"
      rounded="md"
      overflow="auto"
      preLine
      mono
      className="max-h-[400px]"
      {...props}
    />
  );
}
