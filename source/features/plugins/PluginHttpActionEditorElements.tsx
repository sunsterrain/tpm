import { Column } from "../../shared/ui/Column.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function ProcessingEngineColumn(props: StackProps) {
  return <Column responsiveRow align="stretch" className="sm:items-start" gap="3" {...props} />;
}

export function ProcessingEngineSection(props: StackProps) {
  return <Stack noShrink fullWidth className="sm:w-64" space="2" {...props} />;
}
