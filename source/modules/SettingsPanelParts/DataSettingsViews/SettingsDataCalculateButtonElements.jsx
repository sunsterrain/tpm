import { ActionButton } from "../../components/ui/ActionButton.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";

export function DataSettingsHeading(props) {
  return <Heading level={3} scale="xl" weight="bold" mb="4" {...props} />;
}

export function SettingsDataCalculateButtonFrame(props) {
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

export function SettingsDataDeleteAllButton(props) {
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

export function SettingsDataImportOpenaiButton(props) {
  return (
    <ActionButton
      transition="colors"
      padding="mini"
      wrap="nowrap"
      disabledCursor
      {...props}
    />
  );
}

export function ExportLogoRow(props) {
  return <WrappingRow mt="2" align="center" gapX="6" gapY="2" {...props} />;
}

export function ExportOptionGrid(props) {
  return <ResponsiveGrid gapX={6} gapY={2} mt="2" fullWidth {...props} />;
}

export function SettingsDataExportOption(props) {
  return (
    <Field
      check="blue"
      disabledCursor="default"
      className="disabled:bg-gray-400 disabled:hover:bg-gray-400"
      {...props}
    />
  );
}

export function SettingsDataDeleteConfirmButton(props) {
  return (
    <ActionButton
      variant="danger"
      transition="colors"
      padding="mini"
      disabledCursor
      {...props}
    />
  );
}
