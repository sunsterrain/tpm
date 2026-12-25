import { Box } from "../../components/ui/Box.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function BrandNameSection(props) {
  return (
    <Stack
      tone="black"
      layout="row"
      align="center"
      justify="center"
      gap="2"
      weight="semibold"
      className="text-4xl sm:text-5xl"
      {...props}
    />
  );
}

export function BrandTaglineCard(props) {
  return (
    <Box
      tone="black"
      textSize="base"
      textAlign="center"
      my="4"
      className="font-light sm:text-xl sm:my-6"
      {...props}
    />
  );
}
