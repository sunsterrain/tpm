import { Box } from "../../shared/ui/Box.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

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
  return <Stack mb="4" layout="inline" align="center" gapX="2" rounded="lg" {...props} />;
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

export function LoginColumns({ hasLoginMessage, ...props }) {
  return (
    <Box
      fillSm="neutral-100 | neutral-900"
      px="6"
      py="8"
      overflow="auto"
      h="screen"
      className={hasLoginMessage ? "grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-6" : "flex"}
      {...props}
    />
  );
}
