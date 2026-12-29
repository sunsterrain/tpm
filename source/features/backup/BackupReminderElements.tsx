import { Button } from "../../shared/ui/Button.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { WarningTriangleSolidIcon } from "../../shared/icons/libraryIcons.ts";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function KeepYourDataSafeHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      scale="xl3"
      weight="bold"
      layout="row"
      gap="2"
      my="4"
      align="center"
      justify="center"
      tracking="tight"
      {...props}
    />
  );
}

export function BackupWarningIcon(props: {}) {
  return (
    <WarningTriangleSolidIcon className="w-5 h-5 text-orange-500 me-2 inline-block" {...props} />
  );
}

export function SetupBackupSyncColumn(props: StackProps) {
  return <Column align="center" justify="center" gap="2" textAlign="center" wrapItems {...props} />;
}

export function RemindBackupSyncSkipButton(props: ButtonProps) {
  return (
    <Button
      layout="inlineCenter"
      padding="md"
      gap="2"
      className="text-orange-600"
      weight="semibold"
      {...props}
    />
  );
}

export function RemindBackupSyncConfirmSkipButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="inlineCenter"
      gap="2"
      focusRing
      scale="sm"
      padding="md"
      border
      tone="white"
      line="transparent"
      shadow="sm"
      disabledFill="gray"
      className="bg-orange-600 hover:bg-orange-700 focus:ring-orange-500"
      {...props}
    />
  );
}
