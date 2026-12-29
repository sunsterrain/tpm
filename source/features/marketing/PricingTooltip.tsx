import { Tooltip } from "react-tooltip";

import type { I18n } from "@lingui/core";

export const PRICING_TOOLTIP_ID = "pricing-tooltip";
export function PricingTooltip() {
  return (
    <Tooltip
      className="block !max-w-xs"
      id={PRICING_TOOLTIP_ID}
      place="top"
      style={{
        zIndex: 9999,
        fontSize: "13px",
        borderRadius: "7px",
        padding: "5px 10px",
      }}
    />
  );
}

export function FeatureDescription({
  features,
  i18n,
}: {
  features: any[] | { id: string };
  i18n: I18n;
}) {
  return Array.isArray(features)
    ? features.map((feature, index) =>
        feature.text ? (
          <span
            className="underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
            data-tooltip-id={PRICING_TOOLTIP_ID}
            data-tooltip-content={i18n._(feature.tooltip)}
            key={index}
          >
            {i18n._(feature.text)}
          </span>
        ) : (
          <span key={index}>{i18n._(feature)}</span>
        ),
      )
    : i18n._(features);
}
