import { trustedBrandLogos } from "../TeamPromotionPanel.jsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Box } from "../../components/ui/Box.jsx";
export function TeamPromotionPanelView() {
  return (
    <Stack as="section" position="relative" py="8" pyMd="10" overflow="hidden">
      <Column
        maxWidth="5xl"
        mx="auto"
        extraClassName="md:flex-row"
        align="center"
        gap="6"
        gapMd="10"
        px="4"
        pxSm="6"
      >
        <Box noShrink textAlign="center" tone="white" className="md:text-start">
          <Paragraph
            scale="xs"
            className="sm:text-sm"
            weight="medium"
            extraClassName="leading-snug"
          >
            <Trans
              id="mH7CzF"
              /* 5,000+ businesses<0/>worldwide have joined us */ components={{
                0: <br />,
              }}
            />
          </Paragraph>
        </Box>
        <Stack
          position="relative"
          grow
          fullWidth
          overflow="hidden"
          className="marquee-mask"
        >
          <div className="flex marquee-track">
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <CenteredRow noShrink px="5" pxMd="8" key={`a-${index}`}>
                <SpriteImage
                  src={trustedBrandLogo.src}
                  alt={trustedBrandLogo.name}
                  className="block h-7 md:h-14 aspect-[1080/470] brightness-0 invert"
                />
              </CenteredRow>
            ))}
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <CenteredRow noShrink px="5" pxMd="8" key={`b-${index}`}>
                <SpriteImage
                  src={trustedBrandLogo.src}
                  alt={trustedBrandLogo.name}
                  className="block h-7 md:h-14 aspect-[1080/470] brightness-0 invert"
                />
              </CenteredRow>
            ))}
          </div>
        </Stack>
      </Column>
    </Stack>
  );
}
