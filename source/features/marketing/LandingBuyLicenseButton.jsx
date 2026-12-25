import { useLingui } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { SlidingArrowRight } from "./ui/SlidingArrowRight.jsx";

/** The "Get a lifetime license" button repeated under every section of the landing page. */
export function LandingBuyLicenseButton({
  placement,
  ctaText,
  defaultLabel,
  fitWidth = true,
  ...buttonProps
}) {
  const { _ } = useLingui();
  return (
    <ThemedButton
      data-element-id="landing-buy-license-button"
      data-element-key={placement}
      group
      fitWidth={fitWidth}
      {...buttonProps}
    >
      {ctaText || defaultLabel || _({ id: "6arQoE" /* Get a lifetime license now */ })}
      <SlidingArrowRight />
    </ThemedButton>
  );
}
