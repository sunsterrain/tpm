import { PriceLabel } from "./ModelPriceElements.jsx";
import { AddCircleDashedIcon } from "../../shared/icons/AddCircleDashedIcon.jsx";
import { ArrowUpIcon } from "../../shared/icons/ArrowUpIcon.jsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.jsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ModelDetailsBackIcon } from "./ModelDetailsBackIcon.jsx";

const priceIconClasses = "w-3.5 h-3.5 text-slate-600 dark:text-slate-400";

function ModelPriceIcon({ kind }) {
  if (kind === "input_price") return <ModelDetailsBackIcon />;
  if (kind === "output_price") return <ArrowUpIcon size="3.5" tone="slate-600 | slate-400" />;
  if (kind === "cache_read_price")
    return <HistoryRefreshIcon size="3.5" tone="slate-600 | slate-400" />;
  if (kind === "cache_creation_price")
    return <AddCircleDashedIcon size="3.5" tone="slate-600 | slate-400" />;
  return null;
}

// One price with its icon. A price with a `note` is underlined, and the note joins the tooltip.
export function ModelPrice({ kind, label, price, note }) {
  return (
    <PriceLabel explained={note} {...tooltip(note ? `${label} (${note})` : label)}>
      <ModelPriceIcon kind={kind} />
      <span>${price}</span>
    </PriceLabel>
  );
}
