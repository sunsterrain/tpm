import { Box } from "./components/ui/Box.jsx";
import { List } from "./components/ui/List.jsx";

export function ProviderApiKeyNote(props) {
  return (
    <Box
      padding="2"
      rounded="md"
      textSize="xs"
      my="4"
      tone="white"
      fill="green"
      className="shadow"
      {...props}
    />
  );
}

export function ProviderBillingChecklist(props) {
  return <List space="4" textAlign="start" ps="4" marker="disc" {...props} />;
}
