import { Button } from "../../shared/ui/Button.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { WarningTriangleSolidIcon } from "../../shared/icons/WarningTriangleSolidIcon.jsx";

export function KeepYourDataSafeHeading(props) {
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

export function BackupWarningIcon(props) {
  return (
    <WarningTriangleSolidIcon
      className="w-5 h-5 text-orange-500 me-2 inline-block"
      {...props}
    />
  );
}

export function SetupBackupSyncColumn(props) {
  return (
    <Column
      align="center"
      justify="center"
      gap="2"
      textAlign="center"
      wrapItems
      {...props}
    />
  );
}

export function RemindBackupSyncSkipButton(props) {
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

export function RemindBackupSyncConfirmSkipButton(props) {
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
