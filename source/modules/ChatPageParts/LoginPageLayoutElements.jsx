import { Box } from "../components/ui/Box.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function LoginContainer(props) {
  return (
    <Box
      fill="glass"
      fullWidth
      padding="6"
      rounded="2xl"
      paddingSm="8"
      antialiased
      maxWidth="md"
      className="m-auto"
      {...props}
    />
  );
}

export function LoginLogoFrame(props) {
  return (
    <Stack
      mb="4"
      layout="inline"
      align="center"
      gapX="2"
      rounded="lg"
      {...props}
    />
  );
}

export function LoginMessage(props) {
  return (
    <Stack
      layout="grid"
      pxMd="10"
      px="2"
      maxWidth="full"
      className="place-items-center md:overflow-y-auto"
      {...props}
    />
  );
}
