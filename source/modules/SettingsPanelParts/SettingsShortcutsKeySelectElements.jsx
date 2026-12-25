import { SelectField } from "../components/ui/SelectField.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function KeyboardShortcutsAreNotAvaiablSection(props) {
  return (
    <Stack
      layout="block"
      padding="4"
      textSize="xs"
      textAlign="center"
      tone="captionGray"
      className="md:hidden"
      {...props}
    />
  );
}

export function OpenSearchSection(props) {
  return <Stack space="4" my="4" hidden className="md:block" {...props} />;
}

export function SettingsShortcutsKeySelectFrame(props) {
  return (
    <SelectField
      variant="ringGray"
      rounded="md"
      layout="borderless"
      ps="3"
      pe="10"
      w="fit"
      py="1.5"
      leading="sm6"
      scaleSm="sm"
      className="min-w-[140px]"
      {...props}
    />
  );
}
