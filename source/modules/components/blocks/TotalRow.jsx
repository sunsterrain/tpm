// A bold row with a label at one end and an amount at the other.
import { SplitRow } from "../ui/SplitRow.jsx";
export function TotalRow({ label, message }) {
  return (
    <SplitRow weight="semibold" className="text-slate-600 dark:text-slate-400">
      <div>{label}</div>
      <div>{message}</div>
    </SplitRow>
  );
}
