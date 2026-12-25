import { Stack } from "../components/ui/Stack.jsx";

export function ProviderLogoTile(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      noShrink
      overflow="hidden"
      fill="white"
      {...props}
    />
  );
}
