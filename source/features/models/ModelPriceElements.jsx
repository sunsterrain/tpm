import { InlineRow } from "../../shared/ui/InlineRow.jsx";

export function PriceLabel({ explained, ...props }) {
  return (
    <InlineRow
      gap="1"
      cursor="default"
      className={
        explained ? "underline underline-offset-2 decoration-dashed decoration-slate-400" : ""
      }
      {...props}
    />
  );
}
