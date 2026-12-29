import { SelectField } from "../../shared/ui/SelectField.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function ShortcutsUnavailableNote(props: StackProps) {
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

export function OpenSearchSection(props: StackProps) {
  return <Stack space="4" my="4" hidden className="md:block" {...props} />;
}

export function ShortcutSettingsFrame(props: FieldProps) {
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
