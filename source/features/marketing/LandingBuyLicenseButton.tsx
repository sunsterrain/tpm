import { useLingui } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { SlidingArrowRight } from "./ui/SlidingArrowRight.tsx";
import type { ThemedButtonProps } from "../../shared/ui/ThemedButton.tsx";

type LandingBuyLicenseButtonProps = Omit<
  ThemedButtonProps,
  "placement" | "ctaText" | "defaultLabel" | "fitWidth"
> & {
  placement: string;
  ctaText: boolean | undefined;
  defaultLabel?: string;
  fitWidth?: boolean;
};

/** The "Get a lifetime license" button repeated under every section of the landing page. */
export function LandingBuyLicenseButton({
  placement,
  ctaText,
  defaultLabel,
  fitWidth = true,
  ...buttonProps
}: LandingBuyLicenseButtonProps) {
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
