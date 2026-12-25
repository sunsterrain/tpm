import { Button } from "../../components/ui/Button.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";

export function ChatSnapshotsCloudLoginButton(props) {
  return (
    <Button
      variant="primaryFlat"
      rounded="lg"
      weight="medium"
      transition="colors"
      scale="sm"
      padding="md"
      {...props}
    />
  );
}

export function SnapshotsLoadingRow(props) {
  return (
    <Stack layout="row" align="center" justify="center" py="8" {...props} />
  );
}

export function ChatSnapshotsListFrame(props) {
  return (
    <Stack
      layout="column"
      overflow="yAuto"
      className="divide-y divide-slate-900/5 dark:divide-white/5 max-h-[300px]"
      {...props}
    />
  );
}

export function ChatSnapshotsItem(props) {
  return (
    <SplitRow
      py="2"
      px="2"
      gap="4"
      hoverFill="mist"
      rounded="lg"
      extraClassName="transition-colors"
      {...props}
    />
  );
}

export function SnapshotDetailsRow(props) {
  return (
    <WrappingRow
      align="center"
      gapX="3"
      gapY="1"
      minZero
      grow
      textSize="sm"
      {...props}
    />
  );
}

export function ChatSnapshotsViewButton(props) {
  return (
    <LinkButton
      variant="linkHover"
      weight="medium"
      transition="colors"
      scale="sm"
      noShrink
      className="dark:hover:text-blue-300"
      {...props}
    />
  );
}
