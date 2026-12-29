import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function ResearchPlanText(props: TextProps) {
  return (
    <Text
      layout="start"
      scale="xs"
      flex
      column
      gap="2"
      extraClassName="text-slate-600"
      {...props}
    />
  );
}
