import { Box } from "../../shared/ui/Box.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function SyncErrorBadge(props: StackProps) {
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

export function SyncPercentText(props: TextProps) {
  return <Text tone="grayStrong" scale="xl3" weight="semibold" leading="none" tabular {...props} />;
}

export function FirstSyncProgressBar(props: StackProps) {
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

export function SyncStepCircle(props: TextProps) {
  return (
    <Text line="gray" block rounded="full" className="h-[17px] w-[17px] border-2" {...props} />
  );
}

export function SlowSyncNotice(props: StackProps) {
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
