import { Box } from "../../components/ui/Box.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function SearchResultHeading(props) {
  return (
    <Stack textSize="lg" weight="bold" textAlign="center" mb="4" {...props} />
  );
}

export function SearchResultBody(props) {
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
