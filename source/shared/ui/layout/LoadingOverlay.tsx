import { CenteredRow } from "../CenteredRow.tsx";
import type { StackProps } from "../Stack.tsx";

export function LoadingOverlay(props: StackProps) {
  return <CenteredRow fullWidth position="absolute" fullHeight edges="topStart" {...props} />;
}
