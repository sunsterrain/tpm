import { Heading } from "../../shared/ui/Heading.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function CloudSyncBackupHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={3} className="md:block" hidden scale="xl" weight="bold" {...props} />;
}

export function OfTotalUsageText(props: TextProps) {
  return <Text tone="bodyLight" gap="2" alignItems="center" className="flex-row" {...props} />;
}
