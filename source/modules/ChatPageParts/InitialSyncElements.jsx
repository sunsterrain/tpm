import { Box } from "../components/ui/Box.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";

export function SyncErrorBadge(props) {
  return (
    <Stack
      tone="danger"
      fill="red"
      box="12"
      layout="row"
      align="center"
      justify="center"
      rounded="full"
      {...props}
    />
  );
}

export function SyncPercentText(props) {
  return (
    <Text
      tone="grayStrong"
      scale="xl3"
      weight="semibold"
      leading="none"
      tabular
      {...props}
    />
  );
}

export function FirstSyncProgressBar(props) {
  return (
    <Box
      fill="grayLight"
      position="relative"
      rounded="full"
      mt="3"
      overflow="hidden"
      className="h-2"
      {...props}
    />
  );
}

export function SyncStepCircle(props) {
  return (
    <Text
      line="gray"
      block
      rounded="full"
      className="h-[17px] w-[17px] border-2"
      {...props}
    />
  );
}

export function SlowSyncNotice(props) {
  return (
    <Box
      tone="amberInk"
      rounded="xl"
      textSize="sm"
      mt="6"
      px="4"
      py="3"
      className="bg-amber-50 dark:bg-amber-500/10"
      {...props}
    />
  );
}
