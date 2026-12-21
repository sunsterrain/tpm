import { trustedBrandLogos } from "../TeamPromotionPanel.jsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../../components/ui/Text.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
export function TeamPromotionPanelView() {
  return (
    <section className="relative py-8 md:py-10 overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-6 md:gap-10 px-4 sm:px-6">
        <div className="text-white shrink-0 text-center md:text-start">
          <Text
            as="p"
            scale="xs"
            weight="medium"
            className="sm:text-sm leading-snug"
          >
            <Trans
              id="mH7CzF"
              components={{
                0: <br />,
              }}
            />
          </Text>
        </div>
        <Stack
          fullWidth
          grow
          position="relative"
          className="overflow-hidden marquee-mask"
        >
          <div className="flex marquee-track">
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <Stack
                layout="row"
                align="center"
                justify="center"
                noShrink
                className="px-5 md:px-8"
                key={`a-${index}`}
              >
                <SpriteImage
                  src={trustedBrandLogo.src}
                  alt={trustedBrandLogo.name}
                  className="block h-7 md:h-14 aspect-[1080/470] brightness-0 invert"
                />
              </Stack>
            ))}
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <Stack
                layout="row"
                align="center"
                justify="center"
                noShrink
                className="px-5 md:px-8"
                key={`b-${index}`}
              >
                <SpriteImage
                  src={trustedBrandLogo.src}
                  alt={trustedBrandLogo.name}
                  className="block h-7 md:h-14 aspect-[1080/470] brightness-0 invert"
                />
              </Stack>
            ))}
          </div>
        </Stack>
      </div>
    </section>
  );
}
