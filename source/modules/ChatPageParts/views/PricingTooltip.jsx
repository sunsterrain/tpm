import { Tooltip } from "react-tooltip";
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
export function FeatureDescription({ features, i18n }) {
  return Array.isArray(features)
    ? features.map((feature, index) =>
        feature.text ? (
          <span
            data-tooltip-id={PRICING_TOOLTIP_ID}
            data-tooltip-content={i18n._(feature.tooltip)}
            className="underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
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
