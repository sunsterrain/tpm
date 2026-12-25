import { ChevronRightThinIcon } from "../../../shared/icons/ChevronRightThinIcon.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function EditorSectionCount(props) {
  return <Box tone="grayMuted" caps textSize="xs" weight="semibold" {...props} />;
}

export function InstalledPluginCount(props) {
  return (
    <Text
      ms="1"
      weight="medium"
      extraClassName="normal-case tracking-normal"
      tone="faintGray"
      {...props}
    />
  );
}

export function SectionToggleIcon(props) {
  return (
    <ChevronRightThinIcon
      className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}
