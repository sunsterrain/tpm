import { trustedBrandLogos } from "../TeamPromotionPanel.jsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function TeamPromotionPanelView() {
  return (
    <Stack as="section" position="relative" py="8" pyMd="10" overflow="hidden">
      <Stack
        className="max-w-5xl"
        mx="auto"
        layout="column"
        extraClassName="md:flex-row"
        align="center"
        gap="6"
        gapMd="10"
        px="4"
        pxSm="6"
      >
        <div className="text-white shrink-0 text-center md:text-start">
          <Text
            as="p"
            scale="xs"
            className="sm:text-sm"
            weight="medium"
            extraClassName="leading-snug"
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
          position="relative"
          grow
          fullWidth
          overflow="hidden"
          className="marquee-mask"
        >
          <div className="flex marquee-track">
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <Stack
                noShrink
                layout="row"
                align="center"
                justify="center"
                px="5"
                pxMd="8"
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
                noShrink
                layout="row"
                align="center"
                justify="center"
                px="5"
                pxMd="8"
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
      </Stack>
    </Stack>
  );
}
