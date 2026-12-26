import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";

export function SecurityActionsRow({ isMfaEnabled, ...props }) {
  return (
    <WrappingRow
      align="center"
      gap="3"
      className={isMfaEnabled ? "mt-3 border-t border-slate-200 pt-3 dark:border-white/10" : "mt-4"}
      {...props}
    />
  );
}
