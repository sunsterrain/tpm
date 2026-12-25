import { Column } from "./components/ui/Column.jsx";
import { SelectField } from "./components/ui/SelectField.jsx";
import { Stack } from "./components/ui/Stack.jsx";

export function VoiceLanguageSelect(props) {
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

export function AudioInputSection(props) {
  return (
    <Stack textSize="xl" weight="bold" textAlign="center" mb="2" {...props} />
  );
}

export function AutoStartRecordingWhenOpenColumn(props) {
  return <Column align="start" justify="center" gap="2" my="4" {...props} />;
}
