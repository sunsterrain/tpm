import { Tooltip } from "react-tooltip";
import type { ComponentProps } from "react";
import type { I18n } from "@lingui/core";

function FeatureTooltipText(props: ComponentProps<"span">) {
  return (
    <span
      className="underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
      {...props}
    />
  );
}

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
          <FeatureTooltipText
            data-tooltip-id={PRICING_TOOLTIP_ID}
            data-tooltip-content={i18n._(feature.tooltip)}
            key={index}
          >
            {i18n._(feature.text)}
          </FeatureTooltipText>
        ) : (
          <span key={index}>{i18n._(feature)}</span>
        ),
      )
    : i18n._(features);
}
