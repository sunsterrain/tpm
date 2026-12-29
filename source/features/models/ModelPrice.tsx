import type { ComponentProps } from "react";
import { ArrowUpToLineIcon } from "../../shared/icons/ArrowUpToLineIcon.tsx";

import { AddCircleDashedIcon } from "../../shared/icons/AddCircleDashedIcon.tsx";
import { ArrowUpIcon } from "../../shared/icons/ArrowUpIcon.tsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";

function PriceLabel({
  explained,
  ...props
}: Omit<ComponentProps<"span">, "explained"> & { explained: boolean | undefined }) {
  return (
    <span
      className={`flex items-center gap-1 cursor-default ${explained ? "underline underline-offset-2 decoration-dashed decoration-slate-400" : ""}`}
      {...props}
    />
  );
}

function ModelPriceIcon({ kind }: { kind: string }) {
  if (kind === "input_price")
    return (
      <ArrowUpToLineIcon className="rotate-180 w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
    );
  if (kind === "output_price")
    return <ArrowUpIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />;
  if (kind === "cache_read_price")
    return <HistoryRefreshIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />;
  if (kind === "cache_creation_price")
    return <AddCircleDashedIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />;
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
