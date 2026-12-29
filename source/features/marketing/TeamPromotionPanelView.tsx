import type { ComponentProps } from "react";
import { trustedBrandLogos } from "./teamPromotionPanelConstants.ts";
import { Trans } from "@lingui/react";

import { PartnerLogoSprite } from "./ui/PartnerLogoSprite.tsx";

function TeamCustomersColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col max-w-5xl mx-auto md:flex-row items-center gap-6 md:gap-10 px-4 sm:px-6"
      {...props}
    />
  );
}

export function TeamPromotionPanelView() {
  return (
    <section className="relative py-8 md:py-10 overflow-hidden">
      <TeamCustomersColumn>
        <div className="shrink-0 text-center text-white md:text-start">
          <p className="text-xs sm:text-sm font-medium leading-snug">
            <Trans
              id="5,000+ businesses<0/>worldwide have joined us"
              components={{
                0: <br />,
              }}
            />
          </p>
        </div>
        <div className="relative flex-1 w-full overflow-hidden marquee-mask">
          <div className="flex marquee-track">
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <div
                className="flex items-center justify-center shrink-0 px-5 md:px-8"
                key={`a-${index}`}
              >
                <PartnerLogoSprite src={trustedBrandLogo.src} alt={trustedBrandLogo.name} />
              </div>
            ))}
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <div
                className="flex items-center justify-center shrink-0 px-5 md:px-8"
                key={`b-${index}`}
              >
                <PartnerLogoSprite src={trustedBrandLogo.src} alt={trustedBrandLogo.name} />
              </div>
            ))}
          </div>
        </div>
      </TeamCustomersColumn>
    </section>
  );
}
