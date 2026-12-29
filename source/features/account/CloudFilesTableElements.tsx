import { Button } from "../../shared/ui/Button.tsx";
import { DownloadIcon } from "../../shared/icons/DownloadIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function CloudFilesOpenButton(props: ButtonProps) {
  return (
    <Button hoverFill="glassSoft" rounded="full" padding="icon" fadedWhenDisabled {...props} />
  );
}

export function FileDownloadIcon(props: ComponentProps<typeof DownloadIcon>) {
  return (
    <DownloadIcon className="w-4 h-4 shrink-0 text-slate-600 dark:text-slate-400" {...props} />
  );
}

export function CloudFilesPaginationRow(props: StackProps) {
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

export function FileActionLinks(props: StackProps) {
  return <Stack tone="bodyLight" layout="row" gapX="5" ms="auto" {...props} />;
}
