import { Tooltip } from "react-tooltip";
export let PRICING_TOOLTIP_ID = "pricing-tooltip";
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
export function renderFeatureDescription(value, value2) {
  return Array.isArray(value)
    ? value.map((item, index) =>
        item.text ? (
          <span
            data-tooltip-id={PRICING_TOOLTIP_ID}
            data-tooltip-content={value2._(item.tooltip)}
            className="underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
            key={index}
          >
            {value2._(item.text)}
          </span>
        ) : (
          <span key={index}>{value2._(item)}</span>
        ),
      )
    : value2._(value);
}
