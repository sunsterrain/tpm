import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function LoadingSection(props: StackProps) {
  return <Stack layout="row" align="center" justify="center" className="h-16" {...props} />;
}

export function PurchaseConfirmationColumn(props: StackProps) {
  return (
    <Stack
      layout="column"
      align="center"
      justify="center"
      gap="2"
      fullWidth
      padding="2"
      rounded="md"
      fill="gray"
      {...props}
    />
  );
}
