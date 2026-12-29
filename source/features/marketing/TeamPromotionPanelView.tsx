import { Box } from "../../shared/ui/Box.tsx";
import { trustedBrandLogos } from "./teamPromotionPanelConstants.ts";
import { Trans } from "@lingui/react";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { PartnerLogoSprite } from "./ui/PartnerLogoSprite.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function TeamCustomersBand(props: StackProps) {
  return <Stack position="relative" py="8" pyMd="10" overflow="hidden" {...props} />;
}

function TeamCustomersColumn(props: StackProps) {
  return (
    <Column
      maxWidth="5xl"
      mx="auto"
      extraClassName="md:flex-row"
      align="center"
      gap="6"
      gapMd="10"
      px="4"
      pxSm="6"
      {...props}
    />
  );
}

function TeamCustomersCount(props: StackProps) {
  return <Box noShrink textAlign="center" tone="white" className="md:text-start" {...props} />;
}

function TeamCustomersText(props: TextProps) {
  return (
    <Paragraph
      scale="xs"
      className="sm:text-sm"
      weight="medium"
      extraClassName="leading-snug"
      {...props}
    />
  );
}

function TeamLogoStrip(props: StackProps) {
  return (
    <Stack
      position="relative"
      grow
      fullWidth
      overflow="hidden"
      className="marquee-mask"
      {...props}
    />
  );
}

export function TeamPromotionPanelView() {
  return (
    <TeamCustomersBand as="section">
      <TeamCustomersColumn>
        <TeamCustomersCount>
          <TeamCustomersText>
            <Trans
              id="mH7CzF"
              /* 5,000+ businesses<0/>worldwide have joined us */ components={{
                0: <br />,
              }}
            />
          </TeamCustomersText>
        </TeamCustomersCount>
        <TeamLogoStrip>
          <Box layout="row" className="marquee-track">
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <CenteredRow noShrink px="5" pxMd="8" key={`a-${index}`}>
                <PartnerLogoSprite src={trustedBrandLogo.src} alt={trustedBrandLogo.name} />
              </CenteredRow>
            ))}
            {trustedBrandLogos.map((trustedBrandLogo, index) => (
              <CenteredRow noShrink px="5" pxMd="8" key={`b-${index}`}>
                <PartnerLogoSprite src={trustedBrandLogo.src} alt={trustedBrandLogo.name} />
              </CenteredRow>
            ))}
          </Box>
        </TeamLogoStrip>
      </TeamCustomersColumn>
    </TeamCustomersBand>
  );
}
