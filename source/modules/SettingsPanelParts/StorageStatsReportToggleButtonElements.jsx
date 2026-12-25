import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function DebugPagesSection(props) {
  return <Stack mt="6" borderTop line="zinc" pt="4" {...props} />;
}

export function StorageStatsDebugPagesButton(props) {
  return (
    <Button
      layout="row"
      tone="gray"
      scale="sm"
      className="hover:text-gray-900 dark:hover:text-white"
      {...props}
    />
  );
}
