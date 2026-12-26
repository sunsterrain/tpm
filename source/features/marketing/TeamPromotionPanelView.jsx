import { Box } from "../../shared/ui/Box.jsx";
import { trustedBrandLogos } from "./teamPromotionPanelConstants.ts";
import { Trans } from "@lingui/react";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { PartnerLogoSprite } from "./ui/PartnerLogoSprite.jsx";
import {
  TeamCustomersCount,
  TeamCustomersColumn,
  TeamCustomersBand,
  TeamCustomersText,
  TeamLogoStrip,
} from "./TeamPromotionPanelViewElements.jsx";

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
