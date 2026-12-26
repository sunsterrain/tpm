import { SplitRow } from "../../shared/ui/SplitRow.jsx";

export function McpAuthorizationNotice({ needsSignIn, ...props }) {
  return (
    <SplitRow
      gap="4"
      padding="4"
      rounded="xl"
      className={
        needsSignIn ? "bg-yellow-50 dark:bg-yellow-400/20" : "bg-blue-50 dark:bg-blue-400/20"
      }
      {...props}
    />
  );
}
