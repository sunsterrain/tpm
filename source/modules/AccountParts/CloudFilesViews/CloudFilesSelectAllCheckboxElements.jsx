import { Button } from "../../components/ui/Button.jsx";
import { DownloadIcon } from "../../icons/DownloadIcon.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";

export function CloudFilesOpenButton(props) {
  return (
    <Button
      hoverFill="glassSoft"
      rounded="full"
      padding="icon"
      fadedWhenDisabled
      {...props}
    />
  );
}

export function FileDownloadIcon(props) {
  return (
    <DownloadIcon
      className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}

export function Showing00To11ORow(props) {
  return (
    <WrappingRow
      gap="2"
      align="center"
      justify="between"
      padding="3"
      borderTop
      line="glass"
      {...props}
    />
  );
}

export function FileActionLinks(props) {
  return <Stack tone="bodyLight" layout="row" gapX="5" ms="auto" {...props} />;
}
