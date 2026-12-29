import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SecurityActionsRow({
  isMfaEnabled,
  ...props
}: Omit<StackProps, "isMfaEnabled"> & { isMfaEnabled: boolean }) {
  return (
    <WrappingRow
      align="center"
      gap="3"
      className={isMfaEnabled ? "mt-3 border-t border-slate-200 pt-3 dark:border-white/10" : "mt-4"}
      {...props}
    />
  );
}
