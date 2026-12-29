import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import { AddCircleDashedIcon } from "../../shared/icons/AddCircleDashedIcon.tsx";
import { ArrowUpIcon } from "../../shared/icons/ArrowUpIcon.tsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { ModelDetailsBackIcon } from "./ModelDetailsBackIcon.tsx";

function PriceLabel({
  explained,
  ...props
}: Omit<TextProps, "explained"> & { explained: boolean | undefined }) {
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

const priceIconClasses = "w-3.5 h-3.5 text-slate-600 dark:text-slate-400";

function ModelPriceIcon({ kind }: { kind: string }) {
  if (kind === "input_price") return <ModelDetailsBackIcon />;
  if (kind === "output_price") return <ArrowUpIcon size="3.5" tone="slate-600 | slate-400" />;
  if (kind === "cache_read_price")
    return <HistoryRefreshIcon size="3.5" tone="slate-600 | slate-400" />;
  if (kind === "cache_creation_price")
    return <AddCircleDashedIcon size="3.5" tone="slate-600 | slate-400" />;
  return null;
}

interface ModelPriceProps {
  kind: string;
  label: string;
  price: string;
  note?: boolean;
}

// One price with its icon. A price with a `note` is underlined, and the note joins the tooltip.
export function ModelPrice({ kind, label, price, note }: ModelPriceProps) {
  return (
    <PriceLabel explained={note} {...tooltip(note ? `${label} (${note})` : label)}>
      <ModelPriceIcon kind={kind} />
      <span>${price}</span>
    </PriceLabel>
  );
}
