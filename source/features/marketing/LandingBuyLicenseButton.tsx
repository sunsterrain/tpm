import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { useLingui } from "@lingui/react";
import { ThemedButton, type ThemedButtonProps } from "../../shared/ui/ThemedButton.tsx";
import { SlidingArrowRight } from "./ui/SlidingArrowRight.tsx";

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
  const { _: translate } = useLingui();
  return (
    <ThemedButton
      data-element-id="landing-buy-license-button"
      data-element-key={placement}
      {...buttonProps}
      className={joinClassNames("group", buttonProps.className, fitWidth ? "w-fit" : "")}
    >
      {ctaText || defaultLabel || translate("Get a lifetime license now")}
      <SlidingArrowRight />
    </ThemedButton>
  );
}
