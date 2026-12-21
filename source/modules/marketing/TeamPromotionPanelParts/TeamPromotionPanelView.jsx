import { trustedBrandLogos } from "../TeamPromotionPanel.jsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { Trans } from "@lingui/react";
export function TeamPromotionPanelView() {
  return (
    <section className="relative py-8 md:py-10 overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-6 md:gap-10 px-4 sm:px-6">
        <div className="text-white shrink-0 text-center md:text-start">
          <p className="text-xs sm:text-sm font-medium leading-snug">
            <Trans
              id="mH7CzF"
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
                className="shrink-0 flex items-center justify-center px-5 md:px-8"
                key={`a-${index}`}
              >
                <SpriteImage
                  src={trustedBrandLogo.src}
                  alt={trustedBrandLogo.name}
                  className="block h-7 md:h-14 aspect-[1080/470] brightness-0 invert"
                />
              </div>
            ))}
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <div
                className="shrink-0 flex items-center justify-center px-5 md:px-8"
                key={`b-${index}`}
              >
                <SpriteImage
                  src={trustedBrandLogo.src}
                  alt={trustedBrandLogo.name}
                  className="block h-7 md:h-14 aspect-[1080/470] brightness-0 invert"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
