import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function LoginContainer(props: StackProps) {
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

export function LoginLogoFrame(props: StackProps) {
  return <Stack mb="4" layout="inline" align="center" gapX="2" rounded="lg" {...props} />;
}

export function LoginMessage(props: StackProps) {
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

export function LoginColumns({
  hasLoginMessage,
  ...props
}: Omit<StackProps, "hasLoginMessage"> & { hasLoginMessage: boolean }) {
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
