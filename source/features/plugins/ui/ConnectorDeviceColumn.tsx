import { Column } from "../../../shared/ui/Column.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ConnectorDeviceColumn(props: StackProps) {
  return <Column align="center" gap="2" grow className="max-w-[120px]" {...props} />;
}
