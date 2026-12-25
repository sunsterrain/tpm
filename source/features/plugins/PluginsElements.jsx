import { Box } from "../../shared/ui/Box.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Field } from "../../shared/ui/Field.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

export function AddPluginButton(props) {
  return (
    <Button
      layout="rowCenter"
      tone="bodyLight"
      rounded="xl"
      weight="semibold"
      gap="3"
      fullWidth
      transition="colors"
      scale="sm"
      padding="card"
      align="start"
      border
      fadedWhenDisabled
      blockedWhenDisabled
      outlineColor="blue"
      className="min-h-24 border-dashed border-slate-300 enabled:hover:bg-slate-900/10 dark:border-slate-600 dark:enabled:hover:bg-white/20"
      {...props}
    />
  );
}

export function SearchExpandButton(props) {
  return (
    <Button
      layout="rowCenter"
      tone="body"
      hoverFill="glassSoft"
      rounded="xl"
      transition="colors"
      noShrink
      h="11"
      w="11"
      outlineColor="blue"
      {...props}
    />
  );
}

export function ImportAPluginViaUrlCard(props) {
  return (
    <Box
      px="6"
      py="6"
      overflow="yAuto"
      className="h-screen sm:overflow-hidden sm:flex sm:flex-col"
      {...props}
    />
  );
}

export function ImportAPluginViaUrlSection(props) {
  return (
    <Stack
      my="4"
      textAlign="center"
      tone="captionGray"
      hidden
      extraClassName="sm:block"
      {...props}
    />
  );
}

export function PluginsImportUrlFormColumn(props) {
  return <Column my="4" align="center" justify="center" gap="2" {...props} />;
}

export function PluginUrlInput(props) {
  return (
    <Field
      line="gray"
      rounded="lg"
      layout="none"
      padding="x4"
      fullWidth
      text="sm"
      fill="zincDeepDark"
      py="2"
      focusLineDark="blue"
      className="focus:border-blue-500"
      {...props}
    />
  );
}
