import { Column } from "../../shared/ui/Column.tsx";
import { SelectField } from "../../shared/ui/SelectField.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function VoiceLanguageSelect(props: FieldProps) {
  return (
    <SelectField
      variant="ringGrayPlain"
      scale="selectCompact"
      rounded="md"
      noBorder
      className="focus:ring-2"
      {...props}
    />
  );
}

export function AudioInputSection(props: StackProps) {
  return <Stack textSize="xl" weight="bold" textAlign="center" mb="2" {...props} />;
}

export function RecordingOptionsColumn(props: StackProps) {
  return <Column align="start" justify="center" gap="2" my="4" {...props} />;
}
