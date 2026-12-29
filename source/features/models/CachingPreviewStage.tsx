import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function CachingPreviewStage(props: StackProps) {
  return <CenteredRow fullWidth fullHeight padding="6" mt="5" {...props} />;
}
