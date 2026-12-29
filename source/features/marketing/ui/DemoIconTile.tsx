import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function DemoIconTile(props: TextProps) {
  return (
    <Text box="5" block extraClassName="bg-slate-900/10" padding="0.5" rounded="md" {...props} />
  );
}
