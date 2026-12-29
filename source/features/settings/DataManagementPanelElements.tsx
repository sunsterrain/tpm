import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Field } from "../../shared/ui/Field.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function DataSettingsHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} scale="xl" weight="bold" mb="4" {...props} />;
}

export function DataManagementPanelFrame(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton
      weight="semibold"
      layout="inlineRow"
      gap="2"
      className="justify-start disabled:text-gray-500 disabled:hover:no-underline"
      {...props}
    />
  );
}

export function SettingsDataDeleteAllButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="inlineRow"
      focusRing
      transition="colors"
      scale="sm"
      padding="mini"
      border
      disabledCursor
      tone="white"
      line="transparent"
      shadow="sm"
      disabledFill="gray"
      className="bg-orange-600 hover:bg-orange-700 focus:ring-orange-500"
      {...props}
    />
  );
}

export function SettingsDataImportOpenaiButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton transition="colors" padding="mini" wrap="nowrap" disabledCursor {...props} />
  );
}

export function ExportLogoRow(props: StackProps) {
  return <WrappingRow mt="2" align="center" gapX="6" gapY="2" {...props} />;
}

export function ExportOptionGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid gapX={6} gapY={2} mt="2" fullWidth {...props} />;
}

export function SettingsDataExportOption(props: FieldProps) {
  return (
    <Field
      check="blue"
      disabledCursor="default"
      className="disabled:bg-gray-400 disabled:hover:bg-gray-400"
      {...props}
    />
  );
}

export function SettingsDataDeleteConfirmButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton variant="danger" transition="colors" padding="mini" disabledCursor {...props} />
  );
}
