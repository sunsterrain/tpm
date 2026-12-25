import { SplitRow } from "../../../shared/ui/SplitRow.jsx";

export function TotalRow({ label, message }) {
  return (
    <SplitRow weight="semibold" tone="body">
      <div>{label}</div>
      <div>{message}</div>
    </SplitRow>
  );
}
