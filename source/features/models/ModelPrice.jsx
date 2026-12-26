import { AddCircleDashedIcon } from "../../shared/icons/AddCircleDashedIcon.jsx";
import { ArrowUpIcon } from "../../shared/icons/ArrowUpIcon.jsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ModelDetailsBackIcon } from "./ModelDetailsBackIcon.jsx";

const priceIconClasses = "w-3.5 h-3.5 text-slate-600 dark:text-slate-400";

function ModelPriceIcon({ kind }) {
  if (kind === "input_price") return <ModelDetailsBackIcon />;
  if (kind === "output_price") return <ArrowUpIcon className={priceIconClasses} />;
  if (kind === "cache_read_price") return <HistoryRefreshIcon className={priceIconClasses} />;
  if (kind === "cache_creation_price") return <AddCircleDashedIcon className={priceIconClasses} />;
  return null;
}

// One price with its icon. A price with a `note` is underlined, and the note joins the tooltip.
export function ModelPrice({ kind, label, price, note }) {
  return (
    <InlineRow
      gap="1"
      cursor="default"
      className={note ? "underline underline-offset-2 decoration-dashed decoration-slate-400" : ""}
      {...tooltip(note ? `${label} (${note})` : label)}
    >
      <ModelPriceIcon kind={kind} />
      <span>${price}</span>
    </InlineRow>
  );
}
