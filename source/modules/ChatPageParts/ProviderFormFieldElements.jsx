import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function ProviderSettingsFormFieldItem(props) {
  return <Stack layout="row" align="center" gap="3" py="2" {...props} />;
}

export function ProviderFieldHint(props) {
  return (
    <Paragraph
      scale="xs"
      tone="body"
      leading="5"
      className="text-balance"
      {...props}
    />
  );
}

export function ProviderFormFieldProviderFieldLabel(props) {
  return (
    <FieldLabel
      tone="strong"
      scale="sm"
      weight="semibold"
      gap="2"
      leading="5"
      className="flex items-center antialiased"
      {...props}
    />
  );
}

export function ChangeSection(props) {
  return (
    <Stack
      textSize="field"
      tone="strong"
      layout="row"
      align="center"
      gap="2"
      fullWidth
      minZero
      rounded="xl"
      textAlign="start"
      mt="2"
      px="3"
      py="2"
      overflow="hidden"
      bordered
      line="medium"
      h="11"
      growToFill
      className="cursor-text bg-slate-200/60 dark:bg-white/10 placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:ring-blue-600 focus:ring-2 border-none focus:ring-inset dark:border-gray-500 dark:bg-zinc-700"
      {...props}
    />
  );
}

export function ProviderSettingsFormChangeButton(props) {
  return (
    <Button
      wrap="nowrap"
      tone="accentLight"
      fadedWhenDisabled
      ms="auto"
      {...props}
    />
  );
}

export function ProviderSettingsFormField(props) {
  return (
    <Field
      variant="inset"
      rounded="xl"
      layout="plain"
      padding="x4"
      fullWidth
      text="sm"
      h="11"
      className="placeholder:opacity-50"
      {...props}
    />
  );
}

export function ProviderSettingsFormOptionalFieldsButton(props) {
  return (
    <Button
      weight="semibold"
      layout="row"
      gap="2"
      transition="colors"
      scale="xs"
      antialiased
      tone="accent"
      fadedWhenDisabled
      className="dark:text-blue-500"
      {...props}
    />
  );
}

export function OptionalSettingsGroup(props) {
  return (
    <Box
      space="4"
      pt="2"
      line="slateLight"
      ps="4"
      ms="1.5"
      sideLine="start"
      className="dark:border-slate-800"
      {...props}
    />
  );
}
