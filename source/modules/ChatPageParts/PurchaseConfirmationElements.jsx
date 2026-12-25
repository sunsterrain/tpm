import { Stack } from "../components/ui/Stack.jsx";

export function LoadingSection(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      className="h-16"
      {...props}
    />
  );
}

export function PurchaseConfirmationColumn(props) {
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
