import { Heading } from "../../shared/ui/Heading.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function CloudSyncBackupHeading(props) {
  return (
    <Heading
      level={3}
      className="md:block"
      hidden
      scale="xl"
      weight="bold"
      {...props}
    />
  );
}

export function OfTotalUsageText(props) {
  return (
    <Text
      tone="bodyLight"
      gap="2"
      alignItems="center"
      className="flex-row"
      {...props}
    />
  );
}
